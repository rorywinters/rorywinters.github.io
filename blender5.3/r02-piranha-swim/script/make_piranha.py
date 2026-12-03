# Script 1: makes piranha.obj (low-poly, one closed mesh, no rig) for Blender 5.3 Rigging 2.
# Blender coordinates: fish lies along Y, head at Y=-1, tail tip at Y=+1, centred on Z=0.
import math
N=12  # verts per ring
# station: (y, half-width, upper half-height, lower half-height, z-centre)
S=[(-0.93,0.06,0.10,0.16,-0.05),(-0.85,0.11,0.20,0.27,-0.04),(-0.72,0.15,0.30,0.36,-0.02),
   (-0.55,0.17,0.38,0.40,0.0),(-0.35,0.18,0.42,0.41,0.0),(-0.15,0.175,0.41,0.39,0.0),
   (0.05,0.16,0.37,0.35,0.0),(0.25,0.13,0.30,0.28,0.0),(0.42,0.09,0.20,0.19,0.0),
   (0.55,0.055,0.11,0.11,0.0),(0.64,0.04,0.08,0.08,0.0),
   (0.74,0.025,0.17,0.17,0.0),(0.84,0.018,0.28,0.28,0.0),(0.93,0.014,0.38,0.38,0.0),(1.0,0.012,0.44,0.44,0.0)]
def fin(y,lo,hi,peak,amp):
    if y<lo or y>hi: return 0
    if y<=peak: return amp*(y-lo)/(peak-lo)
    return amp*(hi-y)/(hi-peak)
V=[(0,-1.0,-0.04)]  # snout tip (piranha underbite: low)
rings=[]
for (y,w,hu,hl,zc) in S:
    r=[]
    for k in range(N):
        t=2*math.pi*k/N; c=math.cos(t); s=math.sin(t)
        h=hu if c>=0 else hl
        x=w*s; z=zc+h*c; yy=y
        if k==0: z+=fin(y,-0.05,0.5,0.1,0.30)        # dorsal fin
        if k==N//2: z-=fin(y,0.1,0.55,0.25,0.18)     # anal fin
        if y>0.9:  # forked tail: pull the middle of the trailing edge back
            yy=y-0.16*(1-abs(c))**1.5*(y-0.9)/0.1
        if y<-0.8 and c<0: yy-=0.03                  # lower jaw juts forward
        r.append(len(V)); V.append((x,yy,z))
    rings.append(r)
F=[]
for k in range(N): F.append((0,rings[0][(k+1)%N],rings[0][k]))
for a,b in zip(rings,rings[1:]):
    for k in range(N):
        k2=(k+1)%N; F.append((a[k],a[k2],b[k2],b[k]))
F.append(tuple(rings[-1]))  # tail cap
# make normals point outward (compare with centre line)
def outward(f):
    p=[V[i] for i in f]; cx=sum(q[0] for q in p)/len(p); cy=sum(q[1] for q in p)/len(p); cz=sum(q[2] for q in p)/len(p)
    a,b,c=p[0],p[1],p[2]
    u=[b[i]-a[i] for i in range(3)]; v=[c[i]-a[i] for i in range(3)]
    n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
    d=[cx,0,cz] if len(f)!=N else [0,1,0]
    if len(f)==N: return f if n[1]>0 else f[::-1]
    return f if n[0]*d[0]+n[2]*d[2]>=0 else f[::-1]
def vol(F):
    s=0
    for f in F:
        a=V[f[0]]
        for i in range(1,len(f)-1):
            b,c=V[f[i]],V[f[i+1]]
            s+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
    return s
if vol(F)<0: F=[tuple(reversed(f)) for f in F]  # all faces point outward
with open('piranha.obj','w') as o:
    o.write('# Piranha, low poly, no rig. Lesson site rorywinters.github.io, Blender 5.3 Rigging 2. CC0.\n# Import: File > Import > Wavefront (.obj) with default settings (Forward -Z, Up Y).\no Piranha\n')
    for (x,y,z) in V: o.write(f'v {x:.4f} {z:.4f} {-y:.4f}\n')   # Blender (x,y,z) -> OBJ (x, z, -y)
    for f in F: o.write('f '+' '.join(str(i+1) for i in f)+'\n')
print(len(V),'verts',len(F),'faces')
# closed-mesh check: every edge used exactly twice
from collections import Counter
E=Counter()
for f in F:
    for i in range(len(f)): E[tuple(sorted((f[i],f[(i+1)%len(f)])))]+=1
print('edges not shared by 2 faces:',sum(1 for v in E.values() if v!=2))
