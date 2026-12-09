# Script 18: makes tube-man.obj (one object, no rig) for Blender 5.3 Rigging 1. CC0.
# Same as the end of Part 1: body 0.6 x 0.6 x 5 on the grid with 9 rings, arms 0.25 x 0.25 x 3
# across the body at Z 4 with 7 rings, both 32-sided, shaded smooth, as one object.
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from objlib import *
o=Obj()
o.obj("Tube Man")
cylinder_axis(o,(0,0,0),(0,0,5),0.3,cuts=9)
cylinder_axis(o,(-1.5,0,4),(1.5,0,4),0.125,cuts=7,axis="x")
o.save("tube-man.obj","# tube-man.obj - Rigging 1 · An Inflatable Tube Man (rorywinters.github.io). Free to use (CC0).")
