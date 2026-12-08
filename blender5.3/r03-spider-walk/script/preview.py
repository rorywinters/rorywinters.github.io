# Script 2: draws spider-preview.png from spider.obj (three-quarter view, flat grey shading).
import numpy as np, matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
V=[];F=[]
for l in open('spider.obj'):
    if l.startswith('v '): x,z,ny=map(float,l.split()[1:]); V.append((x,-ny,z))
    elif l.startswith('f '): F.append([int(i)-1 for i in l.split()[1:]])
V=np.array(V); fig=plt.figure(figsize=(8,5.5),dpi=110); ax=fig.add_subplot(111,projection='3d')
light=np.array([0.4,-0.6,0.7]); light/=np.linalg.norm(light); polys=[];cols=[]
for f in F:
    p=V[f]; n=np.cross(p[1]-p[0],p[2]-p[0]); nl=np.linalg.norm(n)
    s=0.35+0.55*max(0,np.dot(n/nl,light)) if nl>0 else 0.5
    polys.append(p); cols.append((s*0.55,s*0.5,s*0.47))
pc=Poly3DCollection(polys,facecolors=cols,edgecolors=(0,0,0,0.15),linewidths=0.2); ax.add_collection3d(pc)
ax.set_xlim(-1.4,1.4); ax.set_ylim(-1.4,1.4); ax.set_zlim(-0.3,1.2); ax.set_box_aspect((2.8,2.8,1.5))
ax.view_init(elev=24,azim=-62); ax.set_axis_off(); ax.set_facecolor('#e9ecef'); fig.patch.set_facecolor('#e9ecef')
plt.tight_layout(); plt.savefig('spider-preview.png',bbox_inches='tight',facecolor=fig.get_facecolor())
