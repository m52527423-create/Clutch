"""The weekly case: a black strongbox, two steel chains crossed over it, a padlock. python3 case.py <size> <samples> [out.png]"""
import sys
src = open('/home/claude/clutch/design/blender/chains/frame.py').read().split('# a flat rail under the chain')[0]
exec(src); out = sys.argv[3] if len(sys.argv) > 3 else '/tmp/wcase.png'
W, H, Dp = 3.0, 2.05, 1.5
GLOW = mat('glow', '#FFFFFF', 0, .5, emit=7); PLATE = mat('plate', '#3E414D', .3, .42, coat=.25, bump=.14); EDGE = mat('edge', '#767A87', 1, .30, bump=.08)
def front(o): o.matrix_world = Matrix.Rotation(math.radians(90), 4, 'X') @ o.matrix_basis; return o
UP = Matrix.Rotation(math.radians(90), 4, 'X')   # drawing plane XY -> the front wall XZ, z of the drawing -> towards the camera (-Y)
def put(o): bpy.context.view_layer.update(); o.matrix_world = UP @ o.matrix_world; return o
yl = .42
put(rbox(W, H / 2 + yl - .025, Dp, .10, PLATE, (0, (-H / 2 + yl - .025) / 2, 0), .05)); put(rbox(W, H / 2 - yl - .025, Dp, .10, PLATE, (0, (H / 2 + yl + .025) / 2, 0), .05))
put(rbox(W - .10, .10, Dp - .08, .02, GLOW, (0, yl, 0), .005))
for x in (-1, 1):  # steel bands and corner caps
    put(rbox(.24, H + .05, Dp + .06, .05, EDGE, (x * 1.12, 0, 0), .02))
    for y in (-1, 1): put(rbox(.50, .50, Dp + .10, .12, EDGE, (x * (W / 2 - .20), y * (H / 2 - .20), 0), .04))
    for y in (.72, .12, -.42): ball('rivet', .045, (x * 1.12, -Dp / 2 - .03, y), LITE, sc=(1, .6, 1))
tube('handle', [(-.52, 0, H / 2), (-.50, 0, H / 2 + .26), (-.34, 0, H / 2 + .36), (.34, 0, H / 2 + .36), (.50, 0, H / 2 + .26), (.52, 0, H / 2)], .075, EDGE)
z = Dp / 2 + .12; T = UP
big = dict(L=.50, W=.31, r=.058)
chain(Poly(((-W / 2 + .02, H / 2 - .08), (W / 2 - .02, -H / 2 + .12)), .06), mats=[STEEL, LITE], z=z, **big); chain(Poly(((-W / 2 + .02, -H / 2 + .12), (W / 2 - .02, H / 2 - .08)), .06), mats=[STEEL, LITE], z=z + .06, **big)
# over the lid and round the sides
T = Matrix.Translation((0, 0, H / 2 + .10)); chain(Poly(((-W / 2 + .04, -Dp / 2 - .05), (W / 2 - .3, Dp / 2))), mats=[STEEL, LITE], z=0, **big); chain(Poly(((W / 2 - .04, -Dp / 2 - .05), (-W / 2 + .3, Dp / 2))), mats=[STEEL, LITE], z=.05, **big)
T = UP; py = -.22
link(.72, .54, .072, LITE, (0, py + .36), math.pi / 2, 0, z + .20)
put(rbox(.86, .64, .34, .12, BODY, (0, py, z + .24), .04)); put(rbox(.89, .09, .365, .035, LITE, (0, py + .20, z + .24), .016)); put(rbox(.89, .09, .365, .035, LITE, (0, py - .215, z + .24), .016))
T = Matrix(); ky = -(z + .432)  # a keyhole
bpy.ops.mesh.primitive_cylinder_add(radius=.17, depth=.02, vertices=64, location=(0, ky + .012, py - .005), rotation=(math.radians(90), 0, 0)); bevel(bpy.context.object, .006); bpy.context.object.data.materials.append(LITE)
bpy.ops.mesh.primitive_cylinder_add(radius=.055, depth=.02, vertices=48, location=(0, ky, py + .035), rotation=(math.radians(90), 0, 0)); bpy.context.object.data.materials.append(HOLE)
bpy.ops.mesh.primitive_cone_add(radius1=.055, radius2=.03, depth=.13, vertices=4, location=(0, ky, py - .055), rotation=(0, 0, math.radians(45))); q = bpy.context.object; q.scale = (1, .06, 1); q.data.materials.append(HOLE)
w = D.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.085, .09, .105, 1)
A = (0, 0, 0); card((-4.5, -5, 4.2), 3, 3.4, 10, aim=A); card((4.8, -4.5, 1.6), 1.1, 5, 10, aim=A); card((0, -4.2, 6.5), 5, 1.6, 7, aim=A); card((-5, 2.5, 2.4), 1.4, 5, 16, aim=A); card((5, 2.5, 2.4), 1.4, 5, 16, aim=A); card((0, -7.5, .4), 2.6, 2.6, 1.6, aim=A)
camera(z=.16, dist=13, up=17, lens=110); c = bpy.context.scene.camera; R = Matrix.Rotation(math.radians(-17), 4, 'Z'); bpy.context.view_layer.update(); c.matrix_world = R @ c.matrix_world
print('render', shot(out, size, smp), 's')
