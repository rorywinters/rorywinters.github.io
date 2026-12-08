# Script 1: makes spider.obj (low-poly, no rig) for Blender 5.3 Rigging 3. CC0.
# Blender coordinates: spider faces the front (-Y), body centre at Z 0.5, feet on the grid (Z 0).
# The leg joints use the SAME numbers as the lesson's bone table, so the bones sit inside the legs.
import math
V=[]; F=[]
def add(verts, faces):
    vol=0  # signed volume: flip the part's faces if they point inward
    for f in faces:
        a=verts[f[0]]
        for i in range(1,len(f)-1):
            b_,c=verts[f[i]],verts[f[i+1]]
            vol+=a[0]*(b_[1]*c[2]-b_[2]*c[1])-a[1]*(b_[0]*c[2]-b_[2]*c[0])+a[2]*(b_[0]*c[1]-b_[1]*c[0])
    if vol<0: faces=[tuple(reversed(f)) for f in faces]
    b=len(V); V.extend(verts); F.extend(tuple(i+b for i in f) for f in faces)
def ellipsoid(c, r, seg=16, rings=10):
    vs=[(c[0], c[1], c[2]+r[2])]; fs=[]
    for i in range(1, rings):
        t=math.pi*i/rings
        for j in range(seg):
            p=2*math.pi*j/seg
            vs.append((c[0]+r[0]*math.sin(t)*math.cos(p), c[1]+r[1]*math.sin(t)*math.sin(p), c[2]+r[2]*math.cos(t)))
    vs.append((c[0], c[1], c[2]-r[2])); bot=len(vs)-1
    for j in range(seg): fs.append((0, 1+(j+1)%seg, 1+j))
    for i in range(rings-2):
        a=1+i*seg; b=a+seg
        for j in range(seg): fs.append((a+j, a+(j+1)%seg, b+(j+1)%seg, b+j))
    a=1+(rings-2)*seg
    for j in range(seg): fs.append((bot, a+j, a+(j+1)%seg))
    add(vs, fs)
def tube(p, q, r1, r2, n=8):
    d=[q[i]-p[i] for i in range(3)]; L=math.sqrt(sum(x*x for x in d)); d=[x/L for x in d]
    up=(0,0,1) if abs(d[2])<0.9 else (1,0,0)
    u=[d[1]*up[2]-d[2]*up[1], d[2]*up[0]-d[0]*up[2], d[0]*up[1]-d[1]*up[0]]; ul=math.sqrt(sum(x*x for x in u)); u=[x/ul for x in u]
    w=[d[1]*u[2]-d[2]*u[1], d[2]*u[0]-d[0]*u[2], d[0]*u[1]-d[1]*u[0]]
    vs=[]
    for c,r in ((p,r1),(q,r2)):
        for k in range(n):
            a=2*math.pi*k/n
            vs.append(tuple(c[i]+r*(math.cos(a)*u[i]+math.sin(a)*w[i]) for i in range(3)))
    fs=[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)]
    fs.append(tuple(reversed(range(n)))); fs.append(tuple(range(n,2*n)))
    add(vs, fs)
# Body
ellipsoid((0,0,0.5),(0.32,0.38,0.2))        # head-and-chest (cephalothorax)
ellipsoid((0,0.75,0.6),(0.4,0.5,0.35))      # abdomen
ellipsoid((0.09,-0.34,0.58),(0.05,0.05,0.05),8,6); ellipsoid((-0.09,-0.34,0.58),(0.05,0.05,0.05),8,6)  # eyes
# Legs: (hip, knee, foot) for the LEFT side (+X); the right side mirrors X. Same as the lesson table.
LEGS=[((0.19,-0.23,0.5),(0.45,-0.54,0.9),(0.90,-1.07,0.0)),
      ((0.29,-0.09,0.5),(0.67,-0.22,0.9),(1.33,-0.43,0.0)),
      ((0.29, 0.09,0.5),(0.67, 0.22,0.9),(1.33, 0.43,0.0)),
      ((0.19, 0.23,0.5),(0.45, 0.54,0.9),(0.90, 1.07,0.0))]
for side in (1,-1):
    for h,k,f in LEGS:
        h=(h[0]*side,h[1],h[2]); k=(k[0]*side,k[1],k[2]); f=(f[0]*side,f[1],f[2])
        tube(h,k,0.055,0.045); ellipsoid(k,(0.05,0.05,0.05),8,6); tube(k,f,0.045,0.015)
with open('spider.obj','w') as o:
    o.write('# Spider, low poly, no rig. Lesson site rorywinters.github.io, Blender 5.3 Rigging 3. CC0.\n# Import: File > Import > Wavefront (.obj) with default settings (Forward -Z, Up Y).\no Spider\n')
    for (x,y,z) in V: o.write(f'v {x:.4f} {z:.4f} {-y:.4f}\n')   # Blender (x,y,z) -> OBJ (x, z, -y)
    for f in F: o.write('f '+' '.join(str(i+1) for i in f)+'\n')
print(len(V),'verts',len(F),'faces')
