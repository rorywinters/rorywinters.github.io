#!/usr/bin/env python3
# Script 9 - Per-simulator credits pages (Rory, Dec 5, 2026).
# Rory: "every time, the credit should be very specific to the simulator that we're using ... self-contained
# simulator ... start with what kind of code was taken from MIT, and then list other things as it goes, sort of less significant."
#
# Writes <simulator folder>/credits/index.html for every simulator and Measurement Lab tool in SIMS below.
# Each page lists ONLY what that simulator uses, most significant first:
#   1. outside code (licence, version, copyright holder, what it does here)   2. other outside things (sources, services)
#   3. "written for this site"   4. trademarks it names   5. privacy for this simulator
# Run from the repo folder:  python3 tools/sim_credits.py     (then python3 tools/credits_audit.py, Script 8)
# NEW SIMULATOR? Add it to SIMS here, run this script, and add it to SIMS in assets/credits-link.js (Script 7).
# The script refuses to write a page whose outside code / services don't match what the simulator really loads
# (detect() scans its HTML, JS and lesson files and every /assets/ script they pull in).
import os, re, sys, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ---------------------------------------------------------------- what a simulator really loads
def _crawl(path, seen):
    if path in seen or not os.path.isfile(path):
        return
    seen.add(path)
    if not path.endswith(('.html', '.js', '.mjs')):
        return
    s = open(path, encoding='utf-8', errors='ignore').read()
    d = os.path.dirname(path)
    pats = [r'<script[^>]*\ssrc=["\']([^"\']+)', r'import\s*(?:[^"\';]*?\sfrom\s*)?["\']([^"\']+)["\']',
            r'import\(\s*["\']([^"\']+)', r'["\'](/assets/[^"\'?]+\.js)', r'"three(?:/addons/[^"]*)?"\s*:\s*"([^"]+)"']
    for p in pats:
        for m in re.finditer(p, s):
            u = m.group(1).split('?')[0].split('#')[0]
            if u == 'three':
                u = '/assets/three/three.module.min.js'
            if u.startswith(('http:', 'https:', '//', 'data:')) or '${' in u or not u:
                continue
            full = os.path.normpath(os.path.join(ROOT, u.lstrip('/')) if u.startswith('/') else os.path.join(d, u))
            _crawl(full, seen)

def sim_files(sim):
    """Every file the simulator's pages load (its own folders, their lesson.md files, and the scripts they pull in)."""
    seen = set()
    for folder in sim['scan']:
        base = os.path.join(ROOT, folder)
        for dp, dirs, files in os.walk(base):
            dirs[:] = [x for x in dirs if x != 'credits']
            for fn in files:
                if fn.endswith(('.html', '.js', '.md')):
                    _crawl(os.path.join(dp, fn), seen)
    for extra in sim.get('extra', []):
        _crawl(os.path.join(ROOT, extra), seen)
    return seen

def detect(sim):
    """-> set of credit keys the simulator really uses."""
    files = sim_files(sim)
    rel = {os.path.relpath(f, ROOT).replace(os.sep, '/') for f in files}
    text = {}
    for f in files:
        try:
            text[os.path.relpath(f, ROOT).replace(os.sep, '/')] = open(f, encoding='utf-8', errors='ignore').read()
        except OSError:
            pass
    allt = '\n'.join(text.values())
    own = '\n'.join(v for k, v in text.items() if not k.startswith('assets/'))
    found = set()
    if 'assets/three/three.module.min.js' in rel: found.add('three')
    if 'assets/three/OrbitControls.js' in rel: found.add('orbit')
    if 'peerjs@' in allt: found.update(['peerjs', 'peerserver'])
    if 'qrcode-generator@1.4.4' in allt: found.add('qrcode144')
    if 'assets/qrcode/qrcode.js' in rel: found.add('qrcode')
    if 'gc.zgo.at' in allt: found.add('goatcounter')
    if 'classroom.google.com' in allt: found.add('classroom')
    if re.search(r'youtube(-nocookie)?\.com/embed|youtu\.be/|^video:', own, re.M): found.add('youtube')
    if re.search(r'fonts\.googleapis|@font-face', allt): found.add('fonts')
    return found

KEYED = ('three', 'orbit', 'peerjs', 'qrcode144', 'qrcode', 'peerserver', 'goatcounter', 'classroom', 'youtube', 'fonts')

# ---------------------------------------------------------------- the outside things, by key
MIT = '<a href="https://opensource.org/licenses/MIT" target="_blank" rel="noopener">MIT licence</a>'
LIB = {
  'three': ('three.js', 'release 170 (r170)', 'Copyright © 2010–2024 three.js authors', MIT,
            '<a href="https://threejs.org/" target="_blank" rel="noopener">threejs.org</a> · <a href="https://github.com/mrdoob/three.js" target="_blank" rel="noopener">source code</a>',
            'Stored on this site at <code>/assets/three/three.module.min.js</code>, with its copyright notice kept at the top of the file.'),
  'orbit': ('OrbitControls (a three.js add-on)', 'release 170', 'Copyright © 2010–2024 three.js authors', MIT,
            '<a href="https://threejs.org/docs/#examples/en/controls/OrbitControls" target="_blank" rel="noopener">documentation</a>',
            'Part of the three.js examples. Stored on this site at <code>/assets/three/OrbitControls.js</code>.'),
  'peerjs': ('PeerJS', '1.5.4', 'Copyright © 2015 Michelle Bu and Eric Zhang', MIT,
             '<a href="https://peerjs.com/" target="_blank" rel="noopener">peerjs.com</a> · <a href="https://github.com/peers/peerjs" target="_blank" rel="noopener">source code</a>',
             'Loaded from <a href="https://unpkg.com/" target="_blank" rel="noopener">unpkg.com</a> (or <a href="https://www.jsdelivr.com/" target="_blank" rel="noopener">jsDelivr</a> if unpkg is blocked) only when this feature is turned on.'),
  'qrcode144': ('qrcode-generator', '1.4.4', 'Copyright © 2009 Kazuhiko Arase', MIT,
                '<a href="https://github.com/kazuhikoarase/qrcode-generator" target="_blank" rel="noopener">source code</a>',
                'Loaded from unpkg.com (or jsDelivr) only when a race is set up.'),
  'qrcode': ('qrcode-generator', '2.0.4', 'Copyright © 2009 Kazuhiko Arase', MIT,
             '<a href="https://github.com/kazuhikoarase/qrcode-generator" target="_blank" rel="noopener">source code</a>',
             'Stored on this site at <code>/assets/qrcode/qrcode.js</code> with its copyright notice and licence, so the QR code is made on the device and nothing is sent anywhere.'),
}
QR_USE = 'draws the QR code on the <b>SHARE</b> button, so someone can scan it to open this simulator on their phone'
SVC = {
  'peerserver': ('PeerJS server (0.peerjs.com)', 'The free PeerJS server introduces the browsers to each other. PeerJS also uses Google\'s public STUN server and the PeerJS TURN servers to get through school networks. After that, the browsers talk directly. Only used while this feature is turned on.'),
  'goatcounter': ('GoatCounter visit counter', 'Counts page visits with <a href="https://www.goatcounter.com/" target="_blank" rel="noopener">GoatCounter</a>. No cookies and no personal information: only which page was opened, roughly when, and general browser, screen and country details.'),
  'classroom': ('Google Classroom button (for teachers)', 'The green Classroom button copies this page\'s link and can open <a href="https://classroom.google.com/" target="_blank" rel="noopener">Google Classroom</a> so a teacher can post it. Nothing is sent until a teacher taps it.'),
  'youtube': ('YouTube videos', 'Lesson videos play through YouTube\'s privacy-enhanced player (youtube-nocookie.com), which sets no tracking cookies until a video is played.'),
}
TM = {
  'qr': '"QR Code" is a registered trademark of DENSO WAVE INCORPORATED.',
  'pads': 'Xbox is a trademark of Microsoft. PlayStation is a trademark of Sony Interactive Entertainment. They are named only to say which game controllers work.',
  'browsers': 'Chrome and Android are trademarks of Google LLC. iPhone and Safari are trademarks of Apple Inc. They are named only in tips about which browser to use.',
  'classroom': 'Google Classroom is a trademark of Google LLC.',
  'youtube': 'YouTube is a trademark of Google LLC.',
  'wikipedia': 'Wikipedia is a trademark of the Wikimedia Foundation. Wikipedia articles are only linked for further reading; no text is copied.',
  'cessna': 'Cessna is a trademark of Textron Aviation. The plane is a simplified high-wing trainer in the style of a Cessna 172; it is not made or approved by Textron Aviation.',
  'komatsu': 'Komatsu is a trademark of Komatsu Ltd. One linked operator\'s manual is for a Komatsu truck; the simulator\'s truck is not a copy of any maker\'s design.',
  'nomad': 'Nomad 3 is a trademark of Carbide 3D. This is a teaching simulator made to match the Nomad 3 lessons; it is not made or approved by Carbide 3D.',
  'golfclubs': 'Bel Acres Golf &amp; Country Club and Breezy Bend Country Club are named only to say which courses inspired the holes. The simulator is not made or approved by either club.',
  'mpi': 'Manitoba Public Insurance (MPI) is named only as the source of the rules of the road. The simulator is not made or approved by MPI.',
  'speedsquare': 'Speed Square is a registered trademark of Swanson Tool Co. The tool here is drawn from scratch; it copies no maker\'s design or logo.',
}

def L(text, url):
    return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (html.escape(url, True), text)

# ---------------------------------------------------------------- the simulators
# code:    [(key, what it does in THIS simulator)] in order of importance (qrcode = the SHARE button, every simulator)
# sources: [(title, html)] content this simulator follows or links, most important first
# svc:     service keys, in order
# tm:      trademark keys this simulator names
# privacy: extra privacy lines for this simulator (the standard ones are added automatically)
STD_PRIV = ['No accounts and no emails. Scores, settings and progress are saved only in this browser, on this device.']
TILT = 'Phone steering reads the phone\'s tilt sensor inside the browser. Nothing about it is sent anywhere.'
PEER_PRIV = ('When {what} is turned on, the browsers connect through the free PeerJS server. Only driving data (position, speed, heading) '
             'and the name or initials typed in are sent, and only to the other players in that session. Initials or a nickname are enough. Nothing is kept after the session ends.')
SND = 'Engine and other sounds are made in code with the browser\'s Web Audio; no sound files are downloaded.'

def drive(dir_, name, use3d, sources=(), tm=('pads',), tilt=True, extra_priv=(), svc=('goatcounter', 'classroom'), sound=True):
    return dict(dir=dir_, name=name, root='/' + dir_ + '/', family='^/' + re.escape(dir_) + '/', scan=[dir_],
                code=[('three', use3d), ('qrcode', QR_USE)], sources=list(sources), svc=list(svc), tm=list(tm),
                privacy=([TILT] if tilt else []) + list(extra_priv) + ([SND] if sound else []))

MPI = ('Manitoba Public Insurance (MPI) Driver\'s Handbook', 'The rules of the road in the drills and lessons follow the ' + L('MPI Driver\'s Handbook', 'https://apps.mpi.mb.ca/comms/drivershandbook/') + ', and the lessons link to its pages.')
CCOHS_ETC = []

SIMS = [
  dict(dir='driving/road-ready', name='Road Ready (car)', root='/driving/road-ready/',
       family=r'^/driving/road-ready(?!-moto|-multi)', scan=['driving/road-ready'] + ['driving/' + x for x in [
           'road-ready-challenge', 'road-ready-country', 'road-ready-curb', 'road-ready-empty-lot', 'road-ready-four-way-stops',
           'road-ready-guide', 'road-ready-narrow-streets', 'road-ready-one-way-streets', 'road-ready-parallel', 'road-ready-parking-lot',
           'road-ready-parking-lot-back-out', 'road-ready-parking-skills', 'road-ready-practice-lot', 'road-ready-roundabouts',
           'road-ready-town', 'road-ready-traffic-lights']],
       note='This page covers the car simulator and all of its course lessons.',
       code=[('three', 'draws the 3D town, roads, traffic and the car'),
             ('peerjs', 'class ghost cars: lets students see classmates\' cars while they drive, when the teacher turns it on'),
             ('qrcode', QR_USE)],
       sources=[MPI, ('City of Winnipeg: roundabouts', 'The Roundabouts lesson links the ' + L('City of Winnipeg roundabout guide', 'https://legacy.winnipeg.ca/publicworks/trafficControl/roundabout.stm') + '.')],
       svc=['peerserver', 'goatcounter', 'classroom'], tm=['mpi', 'pads', 'browsers'],
       privacy=[TILT, PEER_PRIV.format(what='class ghost cars'), SND]),
  dict(dir='driving/road-ready-moto', name='Road Ready Motorcycle', root='/driving/road-ready-moto/',
       family=r'^/driving/road-ready-moto', scan=['driving/road-ready-moto'] + ['driving/road-ready-moto-%s' % x for x in
           ['1-controls', '2-start-stop', '3-turning', '4-intersections', '5-lane-position', '6-country']],
       extra=['driving/road-ready/sim.js'],
       note='This page covers the motorcycle simulator and all of its lessons.',
       code=[('three', 'draws the 3D roads, traffic and the motorcycle'), ('qrcode', QR_USE)],
       sources=[('MPI Motorcycle Handbook', 'Riding rules follow the ' + L('MPI Motorcycle Handbook', 'https://www.mpi.mb.ca/en/PDFs/Motorcycle-handbook.pdf') + ' and the ' + L('MPI Driver\'s Handbook', 'https://apps.mpi.mb.ca/comms/drivershandbook/') + ', linked in the lessons.')],
       svc=['goatcounter', 'classroom'], tm=['mpi', 'pads', 'browsers'], privacy=[SND]),
  dict(dir='driving/road-ready-multi', name='Road Ready Multiplayer', root='/driving/road-ready-multi/',
       family=r'^/driving/road-ready-multi/', scan=['driving/road-ready-multi'], extra=['driving/road-ready/sim.js'],
       code=[('three', 'draws the shared 3D town and every player\'s car'),
             ('peerjs', 'connects the players\' browsers for multiplayer driving and races'), ('qrcode', QR_USE)],
       sources=[], svc=['peerserver', 'goatcounter'], tm=[],
       privacy=[PEER_PRIV.format(what='multiplayer'), SND]),
  dict(drive('driving/motocross', 'Motocross Practice', 'draws the 3D dirt track, the bike and the rider', tm=('pads', 'browsers')),
       code=[('three', 'draws the 3D dirt track, the bike and the rider'),
             ('peerjs', 'connects riders\' browsers for races'),
             ('qrcode144', 'draws the join QR code when a race is set up'), ('qrcode', QR_USE)],
       svc=['peerserver', 'goatcounter', 'classroom'],
       privacy=[TILT, PEER_PRIV.format(what='a race'), SND]),
  drive('driving/boat', 'Boat Ready', 'draws the lake, waves, buoys and the boat',
        sources=[('Transport Canada Safe Boating Guide', 'Safety rules follow the ' + L('Transport Canada Safe Boating Guide', 'https://tc.canada.ca/en/marine-transportation/marine-safety/safe-boating-guide') + ' (' + L('TP 511E', 'https://tc.canada.ca/sites/default/files/2026-05/boating_guide_2026_en_acc.pdf') + '), linked in the lessons.')],
        tm=()),
  drive('driving/drone', 'Drone Ready (gym drone)', 'draws the gym and the drone',
        sources=[('Further reading', L('Quadcopter (Wikipedia)', 'https://en.wikipedia.org/wiki/Quadcopter') + ' and ' + L('First-person view (Wikipedia)', 'https://en.wikipedia.org/wiki/First-person_view_(radio_control)') + ' are linked for students who want to know more.')],
        tm=('pads', 'wikipedia')),
  drive('driving/farm-loader', 'Bale Ready (farm loader)', 'draws the farmyard, the bales and the loader',
        sources=[('Farm safety guides', 'Safety rules follow ' + ', '.join([
            L('Canadian Agricultural Safety Association (CASA)', 'https://casa-acsa.ca/'),
            L('Ohio State: round bale handling', 'https://ohioline.osu.edu/factsheet/aex-59127'),
            L('WSPS (Ontario): large bale equipment safety', 'https://wsps.ca/resource-hub/i/1317292/1'),
            L('Manitoba Co-operator: safe large bale handling', 'https://www.manitobacooperator.ca/?p=55876')]) + ', linked in the simulator.')]),
  drive('driving/forklift', 'Lift Ready (forklift)', 'draws the warehouse, the pallets and the forklift', svc=('goatcounter',),
        sources=[('Workplace safety guides', 'Safety rules follow ' + ', '.join([
            L('CCOHS forklift safety pages', 'https://www.ccohs.ca/oshanswers/safety_haz/forklift/operator.html'),
            L('SAFE Work Manitoba / WCB: powered mobile equipment', 'https://www.wcb.mb.ca/topics/powered-mobile-equipment/'),
            L('OSHA (U.S.) powered industrial trucks', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.178AppA')]) + ', linked in the simulator.')]),
  drive('driving/haul-truck', 'Haul Truck (open-pit mine)', 'draws the open-pit mine and the haul truck',
        sources=[('Mine safety guides', 'Safety rules follow ' + ', '.join([
            L('MSHA (U.S.) truck haulage best practices', 'https://www.msha.gov/sites/default/files/Alerts%20and%20Hazards/BP%20Cards/BP-11%20Powered%20Truck%20Haulage%20Dumping.pdf'),
            L('NIOSH: haul truck blind spots', 'https://www.cdc.gov/niosh/mining/works/coversheet576.html'),
            L('Ontario Reg. 854 (Mines and Mining Plants)', 'https://www.ontario.ca/laws/regulation/900854'),
            L('WorkSafeNB: blind spots on dump trucks', 'https://www.worksafenb.ca/general-resources/publications/hazard-alerts/blind-spots-on-dump-trucks-create-dangerous-situations'),
            L('Workplace Safety North: pedestrian and mobile equipment visibility', 'https://workplacesafetynorth.ca/sites/default/files/2023-06/Pedestrian-Mobile-Equipment-Visibility.pdf'),
            L('North American Construction Group: operating haul trucks SOP', 'https://nacg.ca/wp-content/uploads/2023/04/962C-SOP-016-R4-Operating-Haul-Trucks-General_2023-03-31.pdf')])
            + ', and a ' + L('haul truck operator\'s manual on ManualsLib', 'https://www.manualslib.com/manual/1365397/Komatsu-830e.html?page=38') + ' (horn signals), all linked in the simulator.')],
        tm=('komatsu', 'pads', 'youtube')),
  drive('driving/pallet-jack', 'Jack Ready (pallet jack)', 'draws the warehouse and the pallet jack', svc=('goatcounter',),
        sources=[('Workplace safety guides', 'Safety rules follow ' + ', '.join([
            L('CCOHS: maintaining truck control', 'https://www.ccohs.ca/oshanswers/safety_haz/forklift/control.html'),
            L('SAFE Work Manitoba / WCB: powered mobile equipment', 'https://www.wcb.mb.ca/topics/powered-mobile-equipment/'),
            L('WorkSafeNB: industrial lift trucks', 'https://ohsguide.worksafenb.ca/topic/lifttrucks.html'),
            L('Ontario: safe operation of powered lift trucks', 'https://www.ontario.ca/document/guideline-safe-operation-and-maintenance-powered-lift-trucks'),
            L('OSHA (U.S.) 1910.178', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.178')]) + ', linked in the simulator.')]),
  drive('driving/rc-car', 'RC Ready (FPV RC car)', 'draws the track and the RC car, seen from its camera',
        sources=[('Further reading', L('First-person view (radio control), Wikipedia', 'https://en.wikipedia.org/wiki/First-person_view_(radio_control)') + ' is linked for students who want to know more.')],
        tm=('pads', 'wikipedia'), tilt=False),
  drive('flight', 'Sky Ready (flight)', 'draws the plane, the airport, the land and the sky',
        sources=[('Canadian Aviation Regulations', 'Flying rules follow Transport Canada\'s ' + L('Canadian Aviation Regulations', 'https://laws-lois.justice.gc.ca/eng/regulations/SOR-96-433/') + ' (sections 602.14, 602.96 and 605.27) and ' + L('Transport Canada\'s circuit guidance', 'https://tc.canada.ca/en/aviation/publications/aviation-safety-letter/issue-3-2024/back-circuit-changes-tc-aim') + ', linked in the lessons.')],
        tm=('cessna', 'pads', 'browsers', 'youtube')),
  dict(drive('golf', 'Golf', 'draws the course, the ball\'s flight and the golfer\'s view',
        sources=[('Course facts', 'The "Inspired by Bel Acres" front nine uses the par and white-tee yardage from the published scorecard of Bel Acres Golf &amp; Country Club. '
                  'The "Inspired by Breezy Bend" 18 holes use the par, yardage, bends, bunkers and water from Breezy Bend Country Club\'s hole guides. '
                  'The shape of every hole is drawn for the simulator: neither course is an exact map.')],
        tm=('golfclubs', 'pads'), tilt=False, sound=False)),
  dict(drive('robotics/sumo', 'Sumo Ready (robot sumo)', 'draws the ring and the robots',
        sources=[('Further reading', L('Robot-sumo, Wikipedia', 'https://en.wikipedia.org/wiki/Robot-sumo') + ' is linked for students who want to know more.')],
        tm=('wikipedia',), tilt=False)),
  dict(drive('nomad/simulator', 'Nomad Simulator', 'draws the 3D mill, the stock and the cutting tool', tm=('nomad',), tilt=False, sound=False),
       code=[('three', 'draws the 3D mill, the stock and the cutting tool'),
             ('orbit', 'lets you turn, zoom and pan the view around the mill'), ('qrcode', QR_USE)],
       sources=[('Nomad 3 lessons', 'The controls match the Nomad 3 and Groove Block lessons on this site.')]),
  dict(dir='music/trainer', name='Music Trainer', root='/music/trainer/', family=r'^/music/(trainer|carols|whistle-carols|range)/',
       scan=['music/trainer', 'music/carols', 'music/whistle-carols', 'music/range'], extra=['music/songs.js'],
       note='Music Trainer was called Carol Trainer, and it replaces Whistle Carols; the old links open it.', word='trainer', nodisclaim=True,
       code=[('qrcode', QR_USE)],
       sources=['SONGS'], svc=['goatcounter', 'classroom'], tm=['browsers'],
       privacy=['<b>Microphone:</b> the Music Trainer listens through the microphone only while you practise. The sound is worked out on this device '
                'to find the pitch and is never recorded, saved or sent anywhere.',
                '<b>⭐ My songs</b>, your range and your settings are saved only in this browser, on this device. Clearing the browser\'s site data deletes them.',
                'Notes you hear are made in code with the browser\'s Web Audio; no sound files are downloaded.']),
]

# ---------------------------------------------------------------- Measurement Lab tools (one page per tool; grade versions share it)
MTOOLS = [
  ('area-volume', 'Area and volume', []),
  ('building-tape', 'Building tape measure', ['building-tape-9-10']),
  ('combination-square', 'Combination square', []),
  ('dial-thermometer', 'Dial thermometer', []),
  ('digital-scale', 'Digital scale', []),
  ('graduated-cylinder', 'Graduated cylinder', ['graduated-cylinder-9-10']),
  ('measuring-cup', 'Measuring cup', []),
  ('micrometer', 'Micrometer', []),
  ('multimeter', 'Analog multimeter', []),
  ('ruler', 'Ruler', ['ruler-8', 'ruler-9-10']),
  ('sewing-tape', 'Sewing tape measure', ['sewing-tape-9-10']),
  ('speed-square', 'Speed square', []),
  ('spring-scale', 'Spring scale', []),
  ('syringe', 'Syringe', []),
  ('thermometer', 'Thermometer', []),
  ('triple-beam-balance', 'Triple beam balance', []),
  ('vernier-caliper', 'Vernier caliper', ['vernier-caliper-002']),
  ('vernier-caliper-inch', 'Vernier caliper (inch)', []),
]
MSRC = {
  'combination-square': [('Reference tools', 'The blade markings are checked against real combination squares: ' + L('McMaster-Carr 2107A23', 'https://www.mcmaster.com/product/2107A23/') + ' and ' + L('RS 274-1088', 'https://uk.rs-online.com/web/p/products/2741088') + ', linked in the tool.')],
  'multimeter': [('Sources', 'How the meter reads follows ' + ', '.join([
      L('All About Circuits: multimeters', 'https://www.allaboutcircuits.com/textbook/direct-current/chpt-8/multimeters/'),
      L('GlobalSpec: understanding an analog voltmeter', 'https://insights.globalspec.com/article/963/understanding-an-analog-voltmeter'),
      L('LibreTexts: ohmmeter usage', 'https://workforce.libretexts.org/Bookshelves/Electronics_Technology/Electric_Circuits_VI_-_Experiments_(Kuphaldt)/02:_Basic_Concepts_and_Test_Equipment/2.02:_Ohmmeter_Usage'),
      L('Electronics Notes: resistance measurement', 'https://www.electronics-notes.com/articles/test-methods/meters/multimeter-resistance-measurement.php')]) + ', linked in the tool.')],
  'speed-square': [('Sources', 'How to use the square follows ' + ', '.join([
      L('Swanson Tool Co. Blue Book', 'https://swansontoolco.com/resources/blue-book/topics/reading-the-speed-square'),
      L('Make:', 'https://makezine.com/article/workshop/woodworking/skill-builder-use-speed-square/'),
      L('Pro Tool Reviews', 'https://www.protoolreviews.com/tools/hand/measuring-levels/how-to-use-a-speed-square-aka-rafter-square/39977/'),
      L('Family Handyman', 'https://www.familyhandyman.com/tools/how-to-use-a-speed-square/'),
      L('Wikipedia: Speed square', 'https://en.wikipedia.org/wiki/Speed_square')]) + ', linked in the tool.')],
}
for folder, nm, more in MTOOLS:
    d = 'measurement/' + folder
    code = [('qrcode', QR_USE)]
    if folder == 'area-volume':
        code = [('three', 'draws the 3D shapes'), ('orbit', 'lets you turn and zoom around the shapes'), ('qrcode', QR_USE)]
    tm = ['classroom'] + (['speedsquare', 'wikipedia'] if folder == 'speed-square' else [])
    SIMS.append(dict(dir=d, name='Measurement Lab: ' + nm, root='/' + d + '/',
                     family='^/measurement/(' + '|'.join(re.escape(x) for x in [folder] + more) + ')/',
                     scan=[d] + ['measurement/' + x for x in more], code=code, sources=MSRC.get(folder, []),
                     svc=['goatcounter', 'classroom'], tm=tm, privacy=[],
                     note=('This page covers every level of this tool.' if more else ''), tool=True))

# ---------------------------------------------------------------- page
def songs_html():
    s = open(os.path.join(ROOT, 'music', 'songs.js'), encoding='utf-8').read()
    items = re.findall(r"\{ g: '(\w+)', n: '((?:[^'\\]|\\.)*)', by: '((?:[^'\\]|\\.)*)'", s)
    li = ''.join('<li><b>%s</b>: %s</li>' % (html.escape(n.replace("\\'", "'")), html.escape(b.replace("\\'", "'"))) for g, n, b in items)
    return ('Public-domain songs', 'Every melody and every set of words in the song list is in the public domain: traditional carols with English words from before 1929, '
            'and classical pieces by composers who died long ago. Each melody was typed in by hand as a single line of notes; no sheet music was copied.'
            '<details class="lic"><summary>The songs (%d)</summary><ul>%s</ul></details>' % (len(items), li))

MIT_TEXT = '''Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.'''

def page(sim):
    e = html.escape
    word = sim.get('word') or ('tool' if sim.get('tool') else 'simulator')
    back = '<a class="crBack" href="%s">← Back to %s</a>' % (sim['root'], e(sim['name']))
    out = []
    # 1. outside code
    out.append('<h2 id="code">1. Outside code</h2>')
    if sim['code']:
        out.append('<p class="sub">Open-source code this %s is built with, most important first. All of it is under the MIT licence, which lets anyone use it as long as the copyright notice is kept.</p>' % word)
    for i, (k, use) in enumerate(sim['code'], 1):
        name, ver, holder, lic, links, how = LIB[k]
        out.append('<div class="lib" data-credit="%s"><h3>%d. %s <span class="ver">%s</span></h3>'
                   '<p><b>Used here for:</b> %s.</p><p>%s</p><p>%s · %s · %s</p></div>' % (k, i, e(name), e(ver), use, how, holder, lic, links))
    out.append('<details class="lic"><summary>Full text of the MIT licence</summary><pre>%s</pre></details>' % e(MIT_TEXT))
    # 2. other outside things
    other = []
    for src in sim['sources']:
        t, h = songs_html() if src == 'SONGS' else src
        other.append('<div class="item"><h3>%s</h3><p>%s</p></div>' % (e(t), h))
    for k in sim['svc']:
        t, h = SVC[k]
        other.append('<div class="item" data-credit="%s"><h3>%s</h3><p>%s</p></div>' % (k, e(t), h))
    if other:
        out.append('<h2 id="other">2. Other outside things it uses</h2>')
        out.extend(other)
    # 3. written for this site
    out.append('<h2 id="own">%d. Written for this site</h2>' % (3 if other else 2))
    out.append('<p>Everything else in %s (the %s code, the shapes and drawings made in code, the sounds made in code, the lessons and the help screens) '
               'was written for this site by Rory Winters, Winters Innovative Solutions. © 2026. Students are welcome to use it for learning.</p>' % (e(sim['name']), word))
    n = 4 if other else 3
    # 4. trademarks
    tms = ['qr'] + [t for t in sim['tm'] if t != 'qr']
    if 'classroom' in sim['svc'] and 'classroom' not in tms: tms.append('classroom')
    out.append('<h2 id="trademarks">%d. Trademarks</h2>' % n)
    out.append('<p>' + ' '.join(TM[t] for t in tms) + ' Other names belong to their owners. This %s is not made, sponsored or approved by any of these companies.</p>' % word)
    # 5. privacy
    priv = list(STD_PRIV) + list(sim.get('privacy', []))
    priv.append('The <b>SHARE</b> QR code is made on this device; nothing is sent to make it.')
    if 'goatcounter' in sim['svc']:
        priv.append('Visits are counted with GoatCounter: no cookies and no personal information.')
    if 'classroom' in sim['svc']:
        priv.append('The Classroom button opens Google Classroom only when a teacher taps it.')
    priv.append('The site is hosted on ' + L('GitHub Pages', 'https://pages.github.com/') + '. GitHub may keep standard server logs, as any web host does.')
    out.append('<h2 id="privacy">%d. Privacy</h2><ul>%s</ul>' % (n + 1, ''.join('<li>%s</li>' % p for p in priv)))
    if not sim.get('tool') and not sim.get('nodisclaim'):
        out.append('<p class="sub">The simulator is for practice and learning. It is not a substitute for real training, a licensed instructor, or the operator\'s manual of a real machine.</p>')
    note = ('<p class="sub">%s</p>' % e(sim['note'])) if sim.get('note') else ''
    return '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Credits: {name} · Winters Innovative Solutions</title>
<meta name="sim-root" content="{root}">
<meta name="credits-family" content="{family}">
<link rel="icon" href="/favicon.ico?v=3d" sizes="any">
<link rel="stylesheet" href="/assets/lesson.css?v=20261204e">
<!-- Credits for this {word} only (Rory, Dec 5, 2026). MADE BY tools/sim_credits.py (Script 9): change that script, not this file.
     Each simulator stands alone (CLAUDE.md rule 6): no links to other simulators, the site home or the WIS site. -->
<style>
.wrap{{max-width:860px}}
.crBack{{display:inline-block;font:700 18px/1.2 system-ui,sans-serif;color:#fff;background:#1f63c6;border:1px solid #7cc4ff;border-radius:999px;padding:13px 26px;min-height:50px;box-sizing:border-box;text-decoration:none;margin:6px 0 10px}}
.crBack:hover{{background:#174f9f}}
.lib,.item{{background:#fff;border:1px solid var(--line);border-left:8px solid #5b4b9a;border-radius:12px;padding:12px 16px;margin:0 0 14px}}
.item{{border-left-color:#2f8a5b}}
.lib h3,.item h3{{margin:0 0 4px}}
.lib p,.item p{{margin:4px 0}}
.ver{{font-weight:400;color:var(--quiet);font-size:.9em}}
details.lic{{margin:6px 0 14px}}
details.lic summary{{cursor:pointer;color:#3b2d7a;font-weight:600}}
details.lic pre{{white-space:pre-wrap;font-size:13px;background:#f7f7f7;border-radius:8px;padding:10px;overflow-x:auto}}
h2{{margin-top:26px}}
.botBack{{text-align:center;margin:26px 0 30px}}
</style>
</head>
<body>
<div class="wrap">
<header>
  {back}
  <h1>Credits: {name}</h1>
  <p class="sub">What this {word} is built with, and who made it. Most important first.</p>
  {note}
</header>
{body}
<div class="botBack">{back}</div>
</div>
<script>
// Back: return to the exact screen you came from in this {word} (it may still be open), otherwise to its start screen.
(function () {{
  var fam = new RegExp(document.querySelector('meta[name="credits-family"]').content);
  document.querySelectorAll('a.crBack').forEach(function (a) {{
    a.addEventListener('click', function (e) {{
      try {{
        var r = new URL(document.referrer);
        if (r.origin === location.origin && fam.test(r.pathname) && !/\\/credits\\//.test(r.pathname) && history.length > 1) {{ e.preventDefault(); history.back(); }}
      }} catch (x) {{ }}
    }});
  }});
}})();
window.__simShare = true;   // no SHARE button on the credits page itself
</script>
<script src="/assets/sitehome.js?v=8"></script>
<script src="/assets/version.js" defer></script>
</body>
</html>
'''.format(name=e(sim['name']), root=sim['root'], family=e(sim['family'], True), word=word, back=back, note=note, body='\n'.join(out))

def listed_keys(sim):
    return {k for k, _ in sim['code']} | set(sim['svc'])

def main():
    bad = 0
    for sim in SIMS:
        real = detect(sim) & set(KEYED)
        listed = listed_keys(sim)
        if real != listed:
            bad += 1
            print('MISMATCH %-28s missing: %s   not used: %s' % (sim['dir'], sorted(real - listed) or '-', sorted(listed - real) or '-'))
            continue
        out = os.path.join(ROOT, sim['dir'], 'credits')
        os.makedirs(out, exist_ok=True)
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page(sim))
        print('wrote /%s/credits/   %s' % (sim['dir'], ', '.join(k for k, _ in sim['code']) + ' | ' + ', '.join(sim['svc'])))
    if bad:
        print('\n%d page(s) not written: fix SIMS in tools/sim_credits.py so it matches what the simulator loads.' % bad)
        sys.exit(1)

if __name__ == '__main__':
    main()
