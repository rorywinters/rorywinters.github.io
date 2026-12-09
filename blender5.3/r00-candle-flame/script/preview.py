# Draws <name>-preview.png from an OBJ (three-quarter view, flat shading). Usage: preview.py file.obj out.png "r,g,b;r,g,b" lims
import sys, numpy as np, matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d.art3d import Poly3DCollection
src,out=sys.argv[1],sys.argv[2]; cols_by_obj=[tuple(map(float,c.split(','))) for c in sys.argv[3].split(';')]
lim=list(map(float,sys.argv[4].split(',')))
V=[];F=[];oi=-1
for l in open(src):
    t=l.split()
    if not t: continue
    if t[0]=='o': oi+=1
    elif t[0]=='v': x,z,ny=map(float,t[1:]); V.append((x,-ny,z))
    elif t[0]=='f': F.append(([int(i.split('/')[0])-1 for i in t[1:]],oi))
V=np.array(V); fig=plt.figure(figsize=(5,6),dpi=110); ax=fig.add_subplot(111,projection='3d')
light=np.array([0.4,-0.6,0.7]); light/=np.linalg.norm(light); polys=[];cols=[]
for f,o in F:
    p=V[f]; n=np.cross(p[1]-p[0],p[2]-p[0]); nl=np.linalg.norm(n)
    s=0.4+0.55*max(0,np.dot(n/nl,light)) if nl>0 else 0.6
    c=cols_by_obj[min(o,len(cols_by_obj)-1)]; polys.append(p); cols.append((s*c[0],s*c[1],s*c[2]))
ax.add_collection3d(Poly3DCollection(polys,facecolors=cols,edgecolors=(0,0,0,0.12),linewidths=0.2))
ax.set_xlim(lim[0],lim[1]); ax.set_ylim(lim[0],lim[1]); ax.set_zlim(lim[2],lim[3])
ax.set_box_aspect((lim[1]-lim[0],lim[1]-lim[0],lim[3]-lim[2])); ax.view_init(elev=15,azim=-62); ax.set_axis_off()
ax.set_facecolor('#e9ecef'); fig.patch.set_facecolor('#e9ecef'); plt.savefig(out,bbox_inches='tight',pad_inches=0.05)
