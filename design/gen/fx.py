# Animated background (glow + embers) for captain / draft / ban screens.
FXCSS="@keyframes fxD1{0%{transform:translate(0,0) scale(1)}100%{transform:translate(130px,90px) scale(1.25)}}@keyframes fxD2{0%{transform:translate(0,0) scale(1.1)}100%{transform:translate(-120px,-70px) scale(0.9)}}@keyframes fxD3{0%{transform:translate(0,0) scale(1)}100%{transform:translate(70px,-130px) scale(1.2)}}@keyframes fxPulse{0%,100%{opacity:.55}50%{opacity:1}}@keyframes fxEmber{0%{transform:translate(0,0);opacity:0}12%{opacity:.95}80%{opacity:.6}100%{transform:translate(var(--dx,0px),-760px);opacity:0}}.fxa{animation-timing-function:ease-in-out;animation-iteration-count:infinite;animation-direction:alternate}.fxe{animation:fxEmber linear infinite}@media (prefers-reduced-motion: reduce){.fxa,.fxe{animation:none !important}.fxe{opacity:0}}"

def fx_layer(ps):
    st = H(ps)
    blobs = (f'<div class="fxa" style="position: absolute; left: -120px; top: -80px; width: 380px; height: 380px; border-radius: 50%; background: radial-gradient(circle, rgba(255,85,0,0.30), rgba(255,85,0,0) 65%); animation-name: fxD1; animation-duration: 22s; animation-play-state: {st}"></div>'
             f'<div class="fxa" style="position: absolute; right: -140px; top: 260px; width: 340px; height: 340px; border-radius: 50%; background: radial-gradient(circle, rgba(255,150,50,0.20), rgba(255,150,50,0) 65%); animation-name: fxD2; animation-duration: 27s; animation-play-state: {st}"></div>'
             f'<div class="fxa" style="position: absolute; left: 0px; bottom: -200px; width: 460px; height: 460px; border-radius: 50%; background: radial-gradient(circle, rgba(190,40,10,0.24), rgba(190,40,10,0) 65%); animation-name: fxD3; animation-duration: 31s; animation-play-state: {st}"></div>'
             f'<div class="fxa" style="position: absolute; left: 0; right: 0; bottom: 0; height: 260px; background: linear-gradient(0deg, rgba(255,85,0,0.13), rgba(255,85,0,0)); animation-name: fxPulse; animation-duration: 6s; animation-direction: normal; animation-play-state: {st}"></div>')
    em = ""
    for k in range(18):
        left = (k * 37 + 11) % 100
        sz = 2 + (k * 7) % 3
        dur = 8 + (k * 5) % 7
        dl = -((k * 13) % 14)
        dx = ((k * 29) % 50) - 25
        op = 0.55 + ((k * 3) % 5) * 0.1
        em += f'<span class="fxe" style="position: absolute; left: {left}%; bottom: -10px; width: {sz}px; height: {sz}px; border-radius: 50%; background: #FFB27A; box-shadow: 0 0 6px 1px rgba(255,85,0,{op:.2f}); --dx: {dx}px; animation-duration: {dur}s; animation-delay: {dl}s; animation-play-state: {st}"></span>'
    return f'<div aria-hidden="true" style="position: sticky; top: 0; height: 844px; margin-bottom: -844px; overflow: hidden; pointer-events: none">{blobs}{em}</div>'

def stage_fx(op, pe, inner, ps, z=56, pad="22px 16px 120px"):
    s = stage(op, pe, inner, z, pad)
    i = s.index("\n")
    return s[:i + 1] + fx_layer(ps) + "\n" + s[i + 1:]
