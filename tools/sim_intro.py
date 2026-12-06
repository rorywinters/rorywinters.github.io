#!/usr/bin/env python3
# Script 10 - Simulator start cards (Rory, Dec 6, 2026).
# Rory: "There could be a start page with all the stuff, like we want to give credit to the people that we've basically taken
# their stuff from. We want to have a short description of what the simulator does, and then you could have the logo for the
# company ... and then as soon as you click anywhere, it goes to the actual simulator."
#
# Writes assets/sim-intro-data.js, read by assets/sim-intro.js (which credits-link.js loads on every simulator and tool).
# The credits come straight from tools/sim_credits.py (Script 9), so the start card and the credits page always agree.
# Run from the repo folder:  python3 tools/sim_intro.py
# NEW SIMULATOR? Add it to Script 9 as usual, give it a line in DESC below, then run this script. It stops if one is missing.
import os, sys, json, re, importlib.util

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location('sim_credits', os.path.join(ROOT, 'tools', 'sim_credits.py'))
sc = importlib.util.module_from_spec(spec); spec.loader.exec_module(sc)

# One or two short sentences: what the simulator does. Keyed by the simulator's folder.
DESC = {
  'driving/road-ready': 'Drive a car through town, country and highway courses and learn the rules of the road, from pulling away from the curb to roundabouts and parallel parking.',
  'driving/road-ready-moto': 'Ride a motorcycle on the Road Ready roads: controls, starting and stopping, turning, intersections and lane position.',
  'driving/road-ready-multi': 'Drive the Road Ready town with up to 4 friends, joined with a 4-digit code.',
  'driving/motocross': 'Ride a dirt bike on a practice track and learn to lean, brake and jump, then race friends.',
  'driving/boat': 'Drive a small boat on a lake: buoys, docking and the boating rules of the road, for Pleasure Craft Operator Card practice.',
  'driving/drone': 'Fly a drone through hoops in a school gym, with first-person, spot and chase views.',
  'driving/farm-loader': 'Run a tractor loader with a bale grapple: lift, tilt and stack round bales safely.',
  'driving/forklift': 'Learn to drive a forklift with rear-wheel steering: picking, carrying and racking pallets safely.',
  'driving/haul-truck': 'Drive an enormous open-pit mine haul truck: blind spots, loading, hauling and dumping.',
  'driving/pallet-jack': 'Ride a pallet jack around a warehouse: the starter vehicle before the forklift.',
  'driving/rc-car': 'Drive an RC car from its own camera and learn how an RC transmitter works.',
  'flight': 'Fly a small high-wing trainer plane: preflight checks, takeoff, turns, crosswinds and landing.',
  'golf': 'Play a practice golf course, hit balls on the driving range and sink putts on the putting green.',
  'robotics/sumo': 'Drive your wedge robot against the computer in a sumo ring, through 10 levels.',
  'nomad/simulator': 'Jog a desktop CNC mill with the keyboard, set work zero and watch the tool cut the stock.',
  'music/trainer': 'Whistle, hum, sing or play guitar, ukulele or piano along with carols and classics. It listens and shows how close each note is.',
  'measurement/area-volume': 'Convert area and volume between units, with 3D shapes you can turn and zoom around.',
  'measurement/building-tape': 'Read a building tape measure in feet, inches and fractions.',
  'measurement/combination-square': 'Measure and mark with a combination square.',
  'measurement/dial-thermometer': 'Read the temperature on a dial thermometer.',
  'measurement/digital-scale': 'Weigh ingredients on a digital scale and use tare so the container doesn\'t count.',
  'measurement/graduated-cylinder': 'Read the volume of a liquid at the bottom of the meniscus.',
  'measurement/measuring-cup': 'Measure ingredients in cups and millilitres.',
  'measurement/micrometer': 'Read a micrometer\'s sleeve and thimble to 0.01 mm.',
  'measurement/multimeter': 'Read DC volts, DC milliamps, AC volts and ohms on an analog multimeter.',
  'measurement/ruler': 'Line objects up at 0 and read a ruler in millimetres, centimetres and inches.',
  'measurement/sewing-tape': 'Measure around shapes with a soft sewing tape.',
  'measurement/speed-square': 'Measure and mark angles with a speed square.',
  'measurement/spring-scale': 'Read force in newtons on a spring scale.',
  'measurement/syringe': 'Read the volume in a syringe in millilitres.',
  'measurement/thermometer': 'Read the liquid column of a thermometer.',
  'measurement/triple-beam-balance': 'Slide the riders until the beam balances, then read the mass.',
  'measurement/vernier-caliper': 'Measure objects with a vernier caliper, reading the vernier scale to 0.1 mm.',
  'measurement/vernier-caliper-inch': 'Measure objects with an inch vernier caliper, reading to a thousandth of an inch.',
}

def short_copyright(c):
    return c.replace('Copyright ', '').replace('–', '-')

def credit_lines(sim):
    out = []
    for key, _use in sim['code']:
        name, ver, cpy, _lic, _links, _where = sc.LIB[key]
        out.append('%s %s: %s, MIT licence' % (name, ver, short_copyright(cpy)))
    for src in sim['sources']:
        if src == 'SONGS':
            out.append('Songs: public-domain melodies and lyrics (composers and authors are listed on the credits page)')
        else:
            out.append(re.sub(r'<[^>]+>', '', src[0]))
    return out

def main():
    rows, missing = [], []
    for sim in sc.SIMS:
        d = DESC.get(sim['dir'])
        if not d:
            missing.append(sim['dir']); continue
        name = sim['name'].replace('Measurement Lab: ', '')
        rows.append({'f': sim['family'], 'name': name, 'tool': bool(sim.get('tool')) or sim['dir'] == 'music/trainer',
                     'desc': d, 'credits': credit_lines(sim), 'page': sim['root'] + 'credits/'})
    if missing:
        sys.exit('Add a DESC line for: ' + ', '.join(missing))
    js = ('// Made by tools/sim_intro.py (Script 10). Do not edit by hand: edit that script and run it again.\n'
          'window.SIM_INTRO = ' + json.dumps(rows, indent=1, ensure_ascii=False) + ';\n')
    open(os.path.join(ROOT, 'assets', 'sim-intro-data.js'), 'w', encoding='utf-8').write(js)
    print('Wrote assets/sim-intro-data.js for %d simulators and tools.' % len(rows))

if __name__ == '__main__':
    main()
