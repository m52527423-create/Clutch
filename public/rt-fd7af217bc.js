/*
 * Clutch mini app runtime.
 * Renders a screen written in the .dc.html format (template with {{holes}},
 * <sc-if>, <sc-for>, event props and a `class Component extends DCLogic`)
 * as a plain web page, without the design canvas.
 *
 * Model: the template is compiled once into static fragments plus a list of
 * bindings. Every render calls component.renderVals() and updates only the
 * bindings whose value changed.
 */
(function () {
  'use strict';

  var HOLE = /\{\{\s*([^}]*?)\s*\}\}/g;

  function parseExpr(e) {
    if (e === 'true') return { lit: true };
    if (e === 'false') return { lit: false };
    if (e === 'null') return { lit: null };
    if (/^-?\d+(\.\d+)?$/.test(e)) return { lit: Number(e) };
    if (/^'.*'$|^".*"$/.test(e)) return { lit: e.slice(1, -1) };
    return { path: e.split('.') };
  }

  function splitParts(str) {
    if (!str || str.indexOf('{{') < 0) return null;
    var parts = [], last = 0, m;
    HOLE.lastIndex = 0;
    while ((m = HOLE.exec(str))) {
      if (m.index > last) parts.push(str.slice(last, m.index));
      parts.push(parseExpr(m[1]));
      last = m.index + m[0].length;
    }
    if (last < str.length) parts.push(str.slice(last));
    return parts;
  }

  function resolve(scope, p) {
    if ('lit' in p) return p.lit;
    var v = scope[p.path[0]];
    for (var i = 1; i < p.path.length && v != null; i++) v = v[p.path[i]];
    return v;
  }

  // Joins parts into a string, or returns the single hole's raw value.
  function evalParts(scope, parts) {
    if (parts.length === 1 && typeof parts[0] !== 'string') return resolve(scope, parts[0]);
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (typeof p === 'string') { out += p; continue; }
      var v = resolve(scope, p);
      if (v != null && v !== false && v !== true) out += v;
    }
    return out;
  }

  function evtName(attr, el) {
    var n = attr.slice(2);
    if (n === 'change') {
      var t = (el.getAttribute('type') || '').toLowerCase();
      var tag = el.localName;
      if (tag === 'textarea' || (tag === 'input' && t !== 'checkbox' && t !== 'radio' && t !== 'file')) return 'input';
    }
    if (n === 'doubleclick') return 'dblclick';
    return n;
  }

  var PASSIVE = { touchstart: 1, touchmove: 1, wheel: 1, scroll: 1 };
  var BOOL_ATTR = { disabled: 1, hidden: 1, readonly: 1, required: 1, multiple: 1, autofocus: 1, open: 1 };

  /* ---------- compile ---------- */

  // A block is a static fragment plus binding descriptors located by child-index paths.
  function compileBlock(doc, nodes) {
    var frag = doc.createDocumentFragment();
    for (var i = 0; i < nodes.length; i++) frag.appendChild(nodes[i]);
    var binds = [];
    walk(frag, [], binds, doc);
    return { frag: frag, binds: binds };
  }

  function walk(parent, path, binds, doc) {
    var kids = parent.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i], p = path.concat(i);
      if (n.nodeType === 3) {
        var tp = splitParts(n.data);
        if (tp) { binds.push({ path: p, kind: 'text', parts: tp }); n.data = ''; }
        continue;
      }
      if (n.nodeType !== 1) continue;
      var tag = n.localName;
      if (tag === 'sc-if' || tag === 'sc-for') {
        var expr = splitParts(n.getAttribute(tag === 'sc-if' ? 'value' : 'list') || '') || [{ lit: tag === 'sc-for' ? [] : false }];
        var as = n.getAttribute('as') || 'item';
        var sub = compileBlock(doc, Array.prototype.slice.call(n.childNodes));
        var anchor = doc.createComment(tag);
        parent.replaceChild(anchor, n);
        binds.push({ path: p, kind: tag === 'sc-if' ? 'if' : 'for', parts: expr, as: as, sub: sub });
        continue;
      }
      var attrs = Array.prototype.slice.call(n.attributes);
      for (var a = 0; a < attrs.length; a++) {
        var name = attrs[a].name, val = attrs[a].value;
        if (name.indexOf('hint-') === 0) { n.removeAttribute(name); continue; }
        if (name === 'ref') { binds.push({ path: p, kind: 'ref', parts: splitParts(val) || [] }); n.removeAttribute(name); continue; }
        if (name.length > 2 && name[0] === 'o' && name[1] === 'n') {
          binds.push({ path: p, kind: 'event', name: name, parts: splitParts(val) || [] });
          n.removeAttribute(name);
          continue;
        }
        var ap = splitParts(val);
        if (ap) { binds.push({ path: p, kind: 'attr', name: name, parts: ap }); n.removeAttribute(name); }
      }
      walk(n, p, binds, doc);
    }
  }

  /* ---------- instances ---------- */

  function nodeAt(root, path) {
    var n = root;
    for (var i = 0; i < path.length; i++) n = n.childNodes[path[i]];
    return n;
  }

  function Instance(block, rt) {
    var root = document.importNode(block.frag, true);
    this.nodes = Array.prototype.slice.call(root.childNodes);
    this.root = root;
    this.rt = rt;
    // Resolve every binding's node before any structure changes.
    var targets = block.binds.map(function (b) { return nodeAt(root, b.path); });
    this.b = [];
    for (var i = 0; i < block.binds.length; i++) this.b.push(makeBinding(block.binds[i], targets[i], rt));
  }
  Instance.prototype.update = function (scope) {
    for (var i = 0; i < this.b.length; i++) this.b[i].update(scope);
  };
  Instance.prototype.insert = function (parent, before) {
    var src = this.root.childNodes.length ? this.root : null;
    if (src) parent.insertBefore(src, before);
    else for (var i = 0; i < this.nodes.length; i++) parent.insertBefore(this.nodes[i], before);
  };
  Instance.prototype.mounted = function () {
    for (var i = 0; i < this.b.length; i++) if (this.b[i].mounted) this.b[i].mounted();
  };
  Instance.prototype.destroy = function () {
    for (var i = 0; i < this.b.length; i++) if (this.b[i].destroy) this.b[i].destroy();
    for (var j = 0; j < this.nodes.length; j++) {
      var n = this.nodes[j];
      if (n.parentNode) n.parentNode.removeChild(n);
    }
  };

  function makeBinding(d, node, rt) {
    switch (d.kind) {
      case 'text':
        return { last: undefined, update: function (s) {
          var v = evalParts(s, d.parts);
          v = (v == null || v === false || v === true) ? '' : String(v);
          if (v !== this.last) { node.data = v; this.last = v; }
        } };
      case 'attr':
        return { last: {}, update: function (s) {
          var v = evalParts(s, d.parts);
          if (v === this.last) return;
          this.last = v;
          setAttr(node, d.name, v);
        } };
      case 'event': {
        var b = { fn: null, update: function (s) { this.fn = evalParts(s, d.parts); } };
        var type = evtName(d.name, node);
        node.addEventListener(type, function (e) {
          if (typeof b.fn !== 'function') return;
          try { b.fn(e); } catch (err) { rt.fail(err); }
        }, PASSIVE[type] ? { passive: true } : false);
        return b;
      }
      case 'ref':
        return {
          fn: null,
          update: function (s) { this.fn = evalParts(s, d.parts); },
          mounted: function () { if (typeof this.fn === 'function') this.fn(node); },
          destroy: function () { if (typeof this.fn === 'function') this.fn(null); }
        };
      case 'if':
        return {
          inst: null,
          update: function (s) {
            var on = !!evalParts(s, d.parts);
            if (on) {
              if (!this.inst) {
                this.inst = new Instance(d.sub, rt);
                this.inst.update(s);
                this.inst.insert(node.parentNode, node);
                rt.queueMount(this.inst);
              } else this.inst.update(s);
            } else if (this.inst) { this.inst.destroy(); this.inst = null; }
          },
          destroy: function () { if (this.inst) { this.inst.destroy(); this.inst = null; } }
        };
      case 'for':
        return {
          items: [],
          update: function (s) {
            var list = evalParts(s, d.parts);
            if (!list || typeof list.length !== 'number') list = [];
            var n = list.length;
            for (var i = 0; i < n; i++) {
              var sc = Object.create(s);
              sc[d.as] = list[i];
              sc[d.as + 'Index'] = i;
              var it = this.items[i];
              if (it) it.update(sc);
              else {
                it = new Instance(d.sub, rt);
                it.update(sc);
                it.insert(node.parentNode, node);
                rt.queueMount(it);
                this.items.push(it);
              }
            }
            while (this.items.length > n) this.items.pop().destroy();
          },
          destroy: function () { while (this.items.length) this.items.pop().destroy(); }
        };
    }
    return { update: function () {} };
  }

  function cssFromObject(o) {
    var out = '';
    for (var k in o) {
      if (o[k] == null || o[k] === false) continue;
      out += k.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }) + ':' + o[k] + ';';
    }
    return out;
  }

  function setAttr(el, name, v) {
    // Colour themes (app.js): accent colours in values become CSS variables.
    if (typeof v === 'string' && window.__clutchTc && name !== 'value' && name !== 'src' && name !== 'href') v = window.__clutchTc(v);
    if (name === 'style') {
      el.style.cssText = (v && typeof v === 'object') ? cssFromObject(v) : (v == null ? '' : String(v));
      return;
    }
    if (name === 'value' && ('value' in el) && el.localName !== 'button') {
      var sv = v == null ? '' : String(v);
      if (el.value !== sv) el.value = sv;
      return;
    }
    if (name === 'checked' && el.localName === 'input') { el.checked = !!v; return; }
    if (BOOL_ATTR[name]) {
      if (v) el.setAttribute(name, ''); else el.removeAttribute(name);
      if (name === 'disabled' && 'disabled' in el) el.disabled = !!v;
      return;
    }
    if (name.indexOf('aria-') === 0) {
      if (v == null) el.removeAttribute(name); else el.setAttribute(name, String(v));
      return;
    }
    if (v == null || v === false) el.removeAttribute(name);
    else el.setAttribute(name, v === true ? '' : String(v));
  }

  /* ---------- component base ---------- */

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  DCLogic.prototype.setState = function (u, cb) {
    var p = typeof u === 'function' ? u(this.state, this.props) : u;
    if (p) this.state = Object.assign({}, this.state, p);
    if (this.__rt) this.__rt.schedule();
    if (typeof cb === 'function') Promise.resolve().then(cb);
  };
  DCLogic.prototype.forceUpdate = function (cb) {
    if (this.__rt) this.__rt.schedule();
    if (typeof cb === 'function') Promise.resolve().then(cb);
  };

  /* ---------- runtime ---------- */

  function Runtime(container, opts) {
    this.container = container;
    this.opts = opts || {};
    this.pending = false;
    this.mountQ = [];
    this.dead = false;
  }
  Runtime.prototype.queueMount = function (inst) { this.mountQ.push(inst); };
  Runtime.prototype.flushMounts = function () {
    var q = this.mountQ; this.mountQ = [];
    for (var i = 0; i < q.length; i++) q[i].mounted();
  };
  Runtime.prototype.schedule = function () {
    if (this.pending || this.dead) return;
    this.pending = true;
    var self = this;
    Promise.resolve().then(function () { self.pending = false; self.render(); });
  };
  Runtime.prototype.render = function () {
    if (this.dead) return;
    try {
      var vals = this.comp.renderVals() || {};
      this.inst.update(vals);
      this.flushMounts();
      if (this.opts.after) this.opts.after();
    } catch (err) { this.fail(err); }
  };
  Runtime.prototype.fail = function (err) {
    if (this.opts.onError) this.opts.onError(err);
    else console.error(err);
  };

  // Splits a .dc.html document into head nodes, template block and component class.
  function load(html, opts) {
    opts = opts || {};
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var host = doc.querySelector('x-dc') || doc.body;
    var helmet = host.querySelector('helmet');
    var script = doc.querySelector('script[data-dc-script]') || doc.querySelector('script[type="text/x-dc"]');
    if (!script) throw new Error('В экране нет класса Component');
    var src = script.textContent;
    if (script.parentNode) script.parentNode.removeChild(script);
    var head = [];
    if (helmet) {
      head = Array.prototype.slice.call(helmet.childNodes);
      helmet.parentNode.removeChild(helmet);
    }
    var block = compileBlock(doc, Array.prototype.slice.call(host.childNodes));
    var Component = new Function('DCLogic', src + '\n;return Component;')(DCLogic);
    return { head: head, block: block, Component: Component };
  }

  function mount(container, screen, opts) {
    opts = opts || {};
    var added = [];
    screen.head.forEach(function (n) {
      if (n.nodeType !== 1) return;
      added.push(document.head.appendChild(document.importNode(n, true)));
    });
    var rt = new Runtime(container, opts);
    var Cls = opts.extend ? opts.extend(screen.Component, DCLogic) : screen.Component;
    var comp = new Cls(opts.props || {});
    // Rebuilt screen (another colour theme): carries the old state over.
    if (opts.state) comp.state = Object.assign({}, comp.state, opts.state);
    if (opts.before) opts.before(comp);
    comp.__rt = rt;
    rt.comp = comp;
    rt.inst = new Instance(screen.block, rt);
    rt.pending = true; // nothing renders until the first full render below
    try {
      rt.inst.update(comp.renderVals() || {});
    } catch (err) { rt.fail(err); }
    rt.inst.insert(container, null);
    rt.inst.mounted();
    rt.flushMounts();
    rt.pending = false;
    if (typeof comp.componentDidMount === 'function') {
      try { comp.componentDidMount(); } catch (err) { rt.fail(err); }
    }
    rt.unmount = function () {
      rt.dead = true;
      if (typeof comp.componentWillUnmount === 'function') { try { comp.componentWillUnmount(); } catch (e) {} }
      rt.inst.destroy();
      added.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    };
    return rt;
  }

  window.DCRuntime = { load: load, mount: mount, DCLogic: DCLogic };
})();
