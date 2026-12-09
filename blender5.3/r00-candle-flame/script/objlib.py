import math
class Obj:
    """Builds an OBJ in Blender coordinates; writes it for the default import (Forward -Z, Up Y)."""
    def __init__(s): s.out=[]; s.nv=0; s.nn=0
    def obj(s,name): s.out.append(f"o {name}")
    def part(s,verts,faces,normals=None,smooth=True):
        if normals:  # turn any face that points inward so it faces the same way as its normals
            fixed=[]
            for f in faces:
                P=[verts[v] for v,_ in f]; n=[0,0,0]
                for i in range(len(P)):
                    a,b=P[i],P[(i+1)%len(P)]
                    n=[n[0]+a[1]*b[2]-a[2]*b[1],n[1]+a[2]*b[0]-a[0]*b[2],n[2]+a[0]*b[1]-a[1]*b[0]]
                m=[sum(normals[k][i] for _,k in f) for i in range(3)]
                fixed.append(f[::-1] if sum(n[i]*m[i] for i in range(3))<0 else f)
            faces=fixed
        for x,y,z in verts: s.out.append(f"v {x:.5f} {z:.5f} {-y:.5f}")
        if normals:
            for x,y,z in normals: s.out.append(f"vn {x:.5f} {z:.5f} {-y:.5f}")
        s.out.append("s 1" if smooth else "s 0")
        for f in faces:
            if normals: s.out.append("f "+" ".join(f"{v+1+s.nv}//{n+1+s.nn}" for v,n in f))
            else: s.out.append("f "+" ".join(str(v+1+s.nv) for v in f))
        s.nv+=len(verts); s.nn+=len(normals or [])
    def save(s,path,head): open(path,"w").write(head+"\n"+"\n".join(s.out)+"\n")

def cylinder_axis(o, p0, p1, r, n=32, cuts=0, axis="z"):
    """Blender-style cylinder (n sides, n-gon caps) from p0 to p1 along an axis, with evenly spaced loop cuts.
    Sides get smooth normals, caps flat ones (like Shade Auto Smooth)."""
    rings=cuts+2; V=[]; N=[]
    def pt(t,a):
        c=[p0[i]+(p1[i]-p0[i])*t for i in range(3)]; ca,sa=r*math.cos(a),r*math.sin(a)
        if axis=="z": return (c[0]+ca,c[1]+sa,c[2]),(math.cos(a),math.sin(a),0)
        return (c[0],c[1]+sa,c[2]+ca),(0,math.sin(a),math.cos(a))   # along X
    for k in range(rings):
        for j in range(n):
            v,nn=pt(k/(rings-1),2*math.pi*j/n); V.append(v); N.append(nn)
    F=[]
    for k in range(rings-1):
        for j in range(n):
            a,b=k*n+j,k*n+(j+1)%n; c,d=b+n,a+n
            F.append([(a,a),(b,b),(c,c),(d,d)])
    d=[p1[i]-p0[i] for i in range(3)]; L=math.sqrt(sum(x*x for x in d)); d=[x/L for x in d]
    N.append(tuple(-x for x in d)); N.append(tuple(d)); nb,nt=len(N)-2,len(N)-1
    F.append([(j,nb) for j in reversed(range(n))])
    top=(rings-1)*n; F.append([(top+j,nt) for j in range(n)])
    o.part(V,F,N)

def uv_sphere(o,c,rad,seg=32,rings=16):
    V=[];N=[]
    def add(x,y,z):
        V.append((c[0]+rad[0]*x,c[1]+rad[1]*y,c[2]+rad[2]*z))
        nx,ny,nz=x/rad[0],y/rad[1],z/rad[2]; l=math.sqrt(nx*nx+ny*ny+nz*nz); N.append((nx/l,ny/l,nz/l))
    add(0,0,1)
    for i in range(1,rings):
        t=math.pi*i/rings
        for j in range(seg):
            p=2*math.pi*j/seg; add(math.sin(t)*math.cos(p),math.sin(t)*math.sin(p),math.cos(t))
    add(0,0,-1); bot=len(V)-1; F=[]
    for j in range(seg): F.append([0,1+(j+1)%seg,1+j][::-1])
    for i in range(rings-2):
        a=1+i*seg; b=a+seg
        for j in range(seg): F.append([a+j,b+j,b+(j+1)%seg,a+(j+1)%seg])
    a=1+(rings-2)*seg
    for j in range(seg): F.append([bot,a+(j+1)%seg,a+j])
    o.part(V,[[(v,v) for v in f] for f in F],N)
