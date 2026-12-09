# Script 17: makes candle.obj (Candle + Flame, no rig) for Blender 5.3 Rigging 0. CC0.
# Same sizes and places as the lesson's parts table: Candle 0.6 x 0.6 x 2 standing on the grid,
# Flame 0.3 x 0.3 x 0.6 with its centre at Z 2.35. Blender's own Cylinder (32 sides) and UV Sphere (32 x 16).
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from objlib import *
o=Obj()
o.obj("Candle"); cylinder_axis(o,(0,0,0),(0,0,2),0.3)
o.obj("Flame");  uv_sphere(o,(0,0,2.35),(0.15,0.15,0.3))
o.save("candle.obj","# candle.obj - Rigging 0 · A Swaying Candle Flame (rorywinters.github.io). Free to use (CC0).")
