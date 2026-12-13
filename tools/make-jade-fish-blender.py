# First original jade fish concept asset for P1. NOT a scan or a replica of a particular museum artefact.
# Blender 4.5, authored from geometry; intended for further art direction and hand sculpting.
import bpy, math, os, random
from mathutils import Vector
random.seed(4107)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
root=r'E:\git\yijian-dev'
art=os.path.join(root,'art-source','original')
game=os.path.join(root,'cocos-game','assets','game-art','artifacts')
os.makedirs(art,exist_ok=True);os.makedirs(game,exist_ok=True)

def mat(name,color,rough=.28,metal=0.0,alpha=1.0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,alpha);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=(*color,1)
 bs.inputs['Roughness'].default_value=rough
 bs.inputs['Metallic'].default_value=metal
 if 'Subsurface Weight' in bs.inputs: bs.inputs['Subsurface Weight'].default_value=.08 if 'Jade' in name else 0
 return m
jade=mat('Jade - celadon translucency approximation',(0.37,0.62,0.49),.22)
jade2=mat('Jade - light green edges',(0.64,0.80,0.66),.25)
shadow=mat('Jade - olive incisions',(0.29,0.46,0.33),.34)
cream=mat('Jade - white quartz',(0.82,0.88,0.72),.31)
gold=mat('Museum - muted gold',(0.58,0.45,0.24),.31,.7)
base=mat('Museum - jade plinth',(0.17,0.30,0.26),.38)

def uv(name,loc,scale,material,segments=48,rings=20):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=rings,location=loc)
 o=bpy.context.object;o.name=name;o.scale=scale; o.data.materials.append(material)
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 for p in o.data.polygons:p.use_smooth=True
 return o

def curve(name,points,depth,material,cyclic=False):
 cr=bpy.data.curves.new(name,'CURVE');cr.dimensions='3D';cr.resolution_u=16
 spl=cr.splines.new('BEZIER');spl.bezier_points.add(len(points)-1)
 for p,co in zip(spl.bezier_points,points):
  p.co=co;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 spl.use_cyclic_u=cyclic
 cr.bevel_depth=depth;cr.bevel_resolution=3;cr.resolution_u=12
 ob=bpy.data.objects.new(name,cr);bpy.context.collection.objects.link(ob);ob.data.materials.append(material);return ob

def fin(name,coords,material,thickness=.065):
 # Outline is convex-ish; center vertex plus outline, double-sided with beveled silhouette.
 centroid=tuple(sum(p[k] for p in coords)/len(coords) for k in range(3))
 verts=[(centroid[0],centroid[1]-thickness/2,centroid[2]),(centroid[0],centroid[1]+thickness/2,centroid[2])]
 verts +=[(p[0],p[1]-thickness/2,p[2]) for p in coords]
 verts +=[(p[0],p[1]+thickness/2,p[2]) for p in coords]
 n=len(coords);faces=[]
 for i in range(n):
  j=(i+1)%n;faces.append((0,2+i,2+j));faces.append((1,2+n+j,2+n+i))
  faces.append((2+i,2+n+i,2+n+j,2+j))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
 ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
 mod=ob.modifiers.new('Polished jade edges','BEVEL');mod.width=.018;mod.segments=2
 mod2=ob.modifiers.new('Soft contours','WEIGHTED_NORMAL')
 return ob

# Fish faces camera slightly from front (-Y), head left and tail right.
body=uv('JadeFish | sculpted body',(-.2,0,.32),(.99,.42,.52),jade,64,32)
snout=uv('JadeFish | rounded forehead',(-.91,-.02,.36),(.30,.36,.36),jade2)
lips=uv('JadeFish | subtle carved mouth',(-1.15,-.015,.19),(.13,.24,.09),jade)
# Tail and paired flowing fan shapes
tail_base=uv('JadeFish | thin peduncle',(.74,0,.43),(.45,.18,.21),jade)
fin('JadeFish | high tail fin',[(.96,0,.43),(1.22,0,.73),(1.57,0,.98),(1.49,0,.63),(1.25,0,.34)],jade2,.085)
fin('JadeFish | lower tail fin',[(1.02,0,.36),(1.21,0,.07),(1.55,0,-.23),(1.44,0,.08),(1.25,0,.41)],jade,.065)
fin('JadeFish | dorsal fin',[(-.35,.04,.74),(-.10,.06,1.03),(.15,.06,.93),(.39,.02,.70)],jade2,.08)
fin('JadeFish | front pectoral fin',[(-.36,-.38,.25),(-.15,-.57,.08),(.20,-.48,-.07),(.05,-.38,.28)],jade2,.08)
fin('JadeFish | rear pectoral fin',[(.16,.36,.18),(.48,.48,.01),(.57,.38,.18)],jade,.08)
# Carved iris - not a cartoon plastic eye.
uv('JadeFish | eye socket',(-.81,-.345,.47),(.105,.018,.10),shadow,32,16)
uv('JadeFish | eye polished pupil',(-.82,-.368,.475),(.054,.018,.059),cream,32,16)
curve('JadeFish | mouth groove',[(-1.13,-.27,.17),(-.96,-.31,.11),(-.79,-.314,.13)],.012,shadow)
curve('JadeFish | gill incision',[(-.52,-.39,.60),(-.48,-.44,.40),(-.51,-.412,.17)],.012,shadow)
# Semi-circular, deliberately restrained incised scales on the visible flank.
for row in range(3):
 for col in range(5):
  x=-.23+col*.17 + row*.04
  z=.13+row*.15
  cross=max(.0,1-((x+.2)/1.02)**2-((z-.32)/.54)**2)
  y=-.417*math.sqrt(cross)-.007
  points=[(x-.07,y,z+.06),(x,y-.012,z),(x+.07,y,z+.06)]
  curve('JadeFish | scale incision %d %d'%(row,col),points,.004,shadow)
# Wave pedestal with sculpted overlapping crescent strands; all exported as independent meshes.
bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=1.35,depth=.15,location=(0,0,-.43))
plinth=bpy.context.object;plinth.name='JadeFish | museum oval plinth';plinth.scale=(1.12,.74,1);plinth.data.materials.append(base)
bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
bevel=plinth.modifiers.new('Precision rounded edge','BEVEL');bevel.width=.065;bevel.segments=3
for n in range(3):
 ang=n*2*math.pi/3
 pts=[]
 for i in range(6):
  t=i/5
  a=ang+.18 + t*1.45
  rad=.95+ .12*math.sin(t*math.pi)
  pts.append((rad*math.cos(a),rad*.62*math.sin(a),-.30+.05*math.sin(t*math.pi)))
 curve('JadeFish | wave ribbon '+str(n),pts,.026,jade2)
# Museum presentation: lights and camera (not exported to game)
world=bpy.context.scene.world
world.color=(.12,.16,.13)
def area(name,loc,power,color,size):
 bpy.ops.object.light_add(type='AREA',location=loc)
 o=bpy.context.object;o.name=name;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
 direction=Vector((0,0,.32))-o.location;o.rotation_euler=direction.to_track_quat('-Z','Y').to_euler()
area('STUDIO softbox large',(-3,-4,5),550,(1,.93,.80),5.5)
area('STUDIO jade rim',(2.7,2.5,4),650,(.73,.96,.85),4.0)
area('STUDIO fill',(1,-2,1.5),260,(.9,1,.96),3)
bpy.ops.object.camera_add(location=(3,-7,3.3))
cam=bpy.context.object;direction=Vector((0,0,.33))-cam.location
cam.rotation_euler=direction.to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=4.4
bpy.context.scene.camera=cam
bpy.context.scene.render.engine='CYCLES';bpy.context.scene.cycles.samples=32
bpy.context.scene.render.resolution_x=850;bpy.context.scene.render.resolution_y=850;bpy.context.scene.render.resolution_percentage=100
bpy.context.scene.render.film_transparent=True
bpy.context.scene.render.image_settings.file_format='PNG'
bpy.context.scene.render.filepath=os.path.join(art,'jade_fish_v001_preview.png')
bpy.ops.render.render(write_still=True)
# Export only sculpt, not render lights/camera
bpy.ops.object.select_all(action='DESELECT')
for obj in bpy.context.scene.objects:
 if obj.type in ['MESH','CURVE']:
  obj.select_set(True)
bpy.context.view_layer.objects.active=body
bpy.ops.export_scene.gltf(filepath=os.path.join(game,'jade_fish_v001.glb'),export_format='GLB',use_selection=True,export_apply=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(art,'jade_fish_v001.blend'))
print('YIJIAN_ART_SUCCESS GLB='+os.path.join(game,'jade_fish_v001.glb'))
