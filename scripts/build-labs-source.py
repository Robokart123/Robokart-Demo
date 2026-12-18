"""Generates web/src/content/labs.json (Astrophysics Lab) from the J&K Astrophysics BOQ,
the Astrophysics Lab deck and the 3-day Astro J&K training deck. No prices or OEM names."""
import json, sys

IMG = 'labs/astrophysics-lab/'
UNIT_TBC = None  # source BOQ has no Unit column -> shown as a placeholder on the site

AR_SPEC = ('18" x 24" or larger, 6-colour print on minimum 3 mm PVC base. Interactive 3D AR model that students '
           'can rotate and scale. {d} Explanations in English, Urdu and Hindi.')
ar = [
    ('AR Asteroids Chart', 'Animations show asteroid orbits and collisions.'),
    ('AR Charged Solar Particles Chart', "Animations show solar particles interacting with Earth's magnetosphere."),
    ('AR Chandrayaan-1 Chart', "Animations show the spacecraft's journey to the Moon and its discoveries."),
    ('AR Comets Chart', 'Animations show comet orbits, tails and their passage through the Solar System.'),
    ('AR Moon Chart', 'Animations highlight surface features and phases.'),
    ('AR Nebula Chart', "Animations show the nebula's structure and its role in star formation."),
    ('AR Earth Chart', 'Animations highlight continents, oceans and weather patterns.'),
    ('AR Jupiter & its Moons Chart', "Animations show Jupiter's storms and major moons."),
    ('AR Mars Chart', 'Animations highlight surface features such as volcanoes and canyons.'),
    ('AR Mercury Chart', 'Animations show surface features and temperature variations.'),
    ('AR Neptune Chart', "Animations highlight Neptune's atmosphere, storms and rings."),
    ('AR Saturn Chart', "Animations show Saturn's rings and major moons."),
    ('AR Uranus Chart', "Animations show Uranus' tilted axis, rings and major moons."),
    ('AR Venus Chart', 'Animations highlight surface features and extreme temperatures.'),
    ('AR Dwarf Planet – Pluto Chart', 'Animations show surface features and atmosphere.'),
    ('AR Sun Chart', 'Animations show solar flares and surface features, with fun facts.'),
    ('AR Tropic of Cancer & Capricorn Chart', 'Animations show these lines of latitude and their relationship with the Sun.'),
    ('AR Universe Chart', 'Animations show galaxies and cosmic structures.'),
    ('AR Zodiac Chart', 'Animations highlight each zodiac constellation and its mythology.'),
    ('AR The Big Bang Theory Chart', "Animations show the universe's expansion and cosmic evolution."),
    ('AR TRAPPIST-1 and Possibility of Life – A Chart', 'Animations show planetary orbits and the potential for life.'),
    ('AR TRAPPIST-1 and Possibility of Life – B Chart', "Animations show each planet's climate, atmosphere and position in the habitable zone."),
    ('AR The Sun Temple Chart', "Animations show the temple's architecture and significance."),
    ('AR Rashi Chakra Chart', 'Animations show the twelve zodiac signs and their meanings.'),
    ('AR Iron Pillar Chart', 'Animations highlight its history and corrosion-resistant properties.'),
    ('AR Konark Sun Temple Chart', "Animations show the temple's carvings and historical significance."),
    ('AR Apollo Chart', 'Animations show key missions and spacecraft components.'),
]

G_OBS, G_MOD, G_AR, G_ROCKET, G_PHY, G_MECH, G_GLOW, G_IT = (
    'Telescope & sky observation', 'Astronomy working models', 'AR charts & digital content',
    'Rocketry & space technology', 'Physics & optics kits', 'Mechanism construction kit (parts)',
    'Glow-in-the-dark experiment kit (materials)', 'Lab infrastructure & devices')

boq = []
def add(item, spec, qty, group, unit=UNIT_TBC):
    boq.append({'item': item, 'specification': spec, 'quantity': qty, 'unit': unit, 'group': group})

add('Dobsonian Telescope', 'Newtonian reflecting telescope. Primary mirror 8" (200 mm) or larger, parabolic 1/12 wave, BK7, 94% enhanced coating. '
    'Focal length 1200 mm or better, focal ratio f/5 to f/6. Highest practical power 480x, faintest stellar magnitude 14.2. '
    '2" dual-speed 10:1 Crayford focuser with 1.25" adapter. Eyepieces: 30 mm 2" wide-field (68°) and 9 mm 1.25" Plössl (52°); magnification 40x and 133.3x. '
    'Wooden roller-bearing / clutch mount with tension knob, 3-point mirror cell with cooling fan, 2" eyepiece tray, secondary obstruction ≤ 28%, steel or aluminium build. '
    '8x50 or red-dot finder scope and 2x Barlow lens. Optional Moon filter, Sun filter and smartphone adapter.', 1, G_OBS)
add('Motorized Solar System', 'Motorised working model showing the positions of the 8 planets. Metal, plastic and electric motor; 40–80 cm (Sun to outer planet), '
    'height 25–40 cm, weight 1.5–5 kg. Low-noise DC motor (AC adapter / battery) with smooth continuous rotation, variable or preset speed and overheat protection; '
    'BIS-certified motor and adapter. Includes an A3 concept chart on 3 mm PVC with a QR code to a concept video. Minimum 1-year warranty on motor and mechanical parts.', 1, G_MOD)
add('Floating Ball', 'Wooden / MDF air floating ball demonstrating air pressure. Kit includes motor, fan, battery and switch.', 1, G_PHY)
add('DIY Hanging Solar System Kit', 'Make-your-own working model with two-sided scale photographs of the Sun and planets. Includes solar system hard paper board, '
    'long and short pipes, bobbin with thread and joints, and instruction manual.', 1, G_MOD)
add('ISRO Gaganyaan Astronaut Space Suit (Set of 2)', 'Replica / demo suit students can wear. Student sizes Medium and Large; 100% cotton/polyester, high-strength synthetic fibre '
    'with soft breathable lining and foam/fibre padding; orange. Replica helmet (ABS / polycarbonate) with transparent visor and click-fit attachment. '
    'Mock life support, chest control patch, name and mission tag areas. Height 5.5–6 ft when mounted on mannequin. Includes Gaganyaan mission poster.', 1, G_ROCKET, 'Set')
add('Longitude–Latitude–Time Zone Earth Globe', 'Shows direction of rotation, Earth axis, poles, polar circles, Tropics of Cancer and Capricorn, meridians, parallels, '
    'latitude and longitude. Diameter 32 cm or more.', 1, G_MOD)
for name, d in ar:
    add(name, AR_SPEC.format(d=d), 1, G_AR)
add('Constellation Viewer', 'Lets students view and learn about different constellations.', 1, G_OBS)
add('Solar System Model', 'Scaled representation of the solar system, including the Sun and orbiting planets.', 1, G_MOD)
add('Day–Night Model (Electric)', "Demonstrates Earth's rotation and how it causes day and night. ABS / polycarbonate / metal alloy / MDF. Low-noise DC motor "
    '(AC adapter / battery), variable or preset speed, overheat protection, IS safety norms, minimum 1-year warranty on motor and mechanical parts.', 1, G_MOD)
add('Phases of Moon Model', 'Shows the different phases of the Moon as it orbits Earth.', 1, G_MOD)
add('Season Working Model', "Illustrates how Earth's tilt and orbit around the Sun cause seasons.", 1, G_MOD)
add('Time Indicator Model (Sundial)', 'Sundial that indicates time based on the position of the Sun.', 1, G_MOD)
add('Solar–Lunar Eclipse Model', 'Simulates the positions of the Sun, Moon and Earth during solar and lunar eclipses.', 1, G_MOD)
add('Earth Layers Model', "Cross-section model showing Earth's crust, mantle and core.", 1, G_MOD)
add('Satellite Model', 'Replica of a satellite to demonstrate how satellites orbit and function.', 1, G_ROCKET)
add('Rocket to Moon Model', 'Model showing the trajectory a rocket takes from Earth to the Moon.', 1, G_ROCKET)
add('"No Stars During Day" Charts', 'Charts explaining why stars are not visible during the day.', 1, G_OBS)
add('Newton Colour Disc', 'Coloured disc that blends into white light when spun, showing colour mixing.', 1, G_PHY)
add('PSLV Rocket PVC Model', 'DIY PSLV scale model, 11" or taller. Includes 20 parts, stickers, glue and instruction manual.', 1, G_ROCKET)
add('GSLV Rocket PVC Model Kit', 'GSLV model kit in PVC or metal with related accessories.', 1, G_ROCKET)
add('SSLV Model – 57 inch', 'SSLV model in PVC plastic or metal, 57" or taller.', 1, G_ROCKET)
add('Weight of Object on Different Planets Practical Kit', 'Lets students experience how weight varies across planets. Includes a self-explanatory chart.', 1, G_PHY)
add('Aerospace DIY Rocket Kit', 'Body tube 12.7 cm (OD 25.12 mm), nose cone 65.76 mm, fins 40.28 mm, feeding tube 21 cm, spacer rod 30 cm. Includes two-part epoxy, '
    'rocket fuel packs (65 g + 35 g), a pair of 18650 Li-ion 2500 mAh cells with 2-cell holder, 6 m igniter wire (0.4 mm), jumper wire, paper tape, '
    '12 mm self-locking push-button switch and wooden spoon.', 5, G_ROCKET)
add('Rocket Kit (Class C Motor)', 'Reusable DIY model rocket, peak altitude 140 m (450 ft) or more. Kraft-paper body tube 450 mm+ (Ø 33 mm+), HDPE nose cone, '
    '5 laser-cut PP fins, motor housing, block and centering rings, launch lug, 2 igniters and Class C model rocket motor (2.5 s burn). '
    'Educational-grade, pre-measured, factory-sealed fuel with certified safety documentation and a non-sparking, insulated storage container. '
    'Includes instruction manual and build tools.', 1, G_ROCKET)
mech = [('2-Piece Connector', '15 mm x 0.8 mm or larger, ABS, compatible with brick board.', 18), ('3-Piece Connector', '21 mm x 0.8 mm or larger, ABS.', 5),
        ('Hollow Spacer', '10 mm or larger diameter, 1 mm thick, ABS.', 5), ('Long Hollow Spacer', '20 mm or larger diameter, 1 mm thick, ABS.', 5),
        ('T Connector', '15 mm x 10 mm or larger; plus-shaped and round 8 mm holes, ABS.', 12), ('1 x 3 Two-Way Free Connector', '20 mm x 0.8 mm or larger, free-moving, ABS.', 10),
        ('3 x 1 Plus Connector', '30 x 10 x 10 mm or larger, plus-shaped centre for shafts, ABS.', 3), ('3 x 1 Brick', '30 x 10 x 10 mm or larger, plus centre and two 8 mm holes, ABS.', 6),
        ('5 x 1 Brick – A', '50 x 10 x 10 mm or larger, five 8 mm holes, ABS.', 6), ('5 x 1 Brick – B', '50 x 10 x 10 mm or larger, central spiral slot for screw shaft, ABS.', 1),
        ('7 x 1 Brick', '70 x 10 x 10 mm or larger, 8 mm holes, ABS.', 3), ('11 x 1 Brick', '110 x 10 x 10 mm or larger, one row of 11 holes (8 mm), ABS.', 8),
        ('Wheel with Rubber Grip', '44 mm or larger diameter, 24 mm or thicker, ABS with rubber grip.', 4), ('Shaft – A', '60 mm or longer, ABS.', 3),
        ('Shaft – B', '100 mm or longer, ABS.', 1), ('Disassembling Tool', '90 x 15 x 15 mm or larger, ABS.', 1),
        ('11 x 7 Brick Board', '111 x 70 x 10 mm or larger base board with 77+ holes, ABS.', 2), ('Spur Gear 1', '20 mm or larger diameter, 10 mm or thicker, ABS.', 2),
        ('Spur Gear 2', '60 mm or larger diameter, 10 mm or thicker, ABS.', 2), ('7 x 5 x 7 U-Shape Brick', '76 x 50 x 10 mm or larger, U-shaped with connecting protrusions, ABS.', 2),
        ('13 x 5 x 13 U-Shape Brick', '140 x 50 x 10 mm or larger, U-shaped with connecting protrusions, ABS.', 1), ('Shaft – C', '170 mm or longer, ABS.', 1),
        ('Screw Shaft', '120 x 8 mm or larger spiral screw shaft, ABS.', 1), ('Zig-Zag Connector', '50 x 10 x 10 mm or larger, ABS.', 4),
        ('Idler Gear', '20 mm or larger diameter, 10 mm or thicker, ABS.', 3)]
for n, s, q in mech:
    add(n, s, q, G_MECH)
add("Newton's 1st Law Kit", 'PVC base 16 x 12 cm or larger with PVC pipe stand, acrylic strip and egg-shaped ball; interchangeable test masses (egg, metal sphere, wooden block) to show inertia.', 1, G_PHY)
add("Newton's 2nd Law Kit", 'Cart–mass system with pulley and variable force set-up showing the relationship between force, mass and acceleration.', 1, G_PHY)
add("Newton's 3rd Law Kit", 'Wooden base 15 x 15 cm or larger (20 mm thick), MS rods (4 mm or more) and 5 steel balls.', 1, G_PHY)
add('Reflection of Light Kit', 'Light source with up–down shade direction, red light colour or higher. [SPEC TO CONFIRM]', 1, G_PHY)
add('Periscope Kit', 'MDF / wood DIY kit with step-by-step building instructions. [SPEC TO CONFIRM – source text describes a printing press]', 1, G_PHY)
add('Rocket Model', 'Model of a rocket to teach the principles of rocketry and space travel.', 1, G_ROCKET)
add('Kaleidoscope', 'DIY MDF kit: wooden sheets, 3 child-safe mirrors, 60 colourful beads and 116 loose parts, with construction manual.', 1, G_PHY)
glow = [('Baking Soda', 'Baking soda.', 1), ('Green Glow Powder', 'Green glow powder.', 1), ('Glycerin Flakes', 'Glycerin flakes.', 1), ('Brightener', 'Brightener.', 1),
        ('Glow Powder – Aqua', 'Aqua glow powder.', 1), ('Paper Clip', 'Standard size.', 2), ('Plastic Buttons', '15 x 15 x 15 mm or larger.', 2),
        ('Plastic Pipe', '150 mm x 6 mm, transparent.', 1), ('MDF Circle', 'White MDF circle, 90 mm diameter or larger.', 1), ('Plastic Spoon', 'Plastic spoon. [SIZE TO CONFIRM – source says "1mg"]', 1),
        ('Glow Sticks', '200 mm long.', 3), ('Beaker', '50 ml, plastic.', 1), ('Wooden Stick', '153 mm x 5 mm.', 1), ('Dropper', 'Plastic, 3 ml.', 1),
        ('Container', 'Circular plastic container, 120 x 17 mm, with tap.', 1), ('Fluorescent Dye', 'Fluorescent dye liquid.', 1), ('Vinegar', 'Vinegar liquid.', 1),
        ('Cell', '3 V lithium cell.', 2), ('Foam Cut-outs', '7 mm thick.', 1), ('LED', '4 different colours.', 1)]
for n, s, q in glow:
    add(n, s, q, G_GLOW)
add('3D Printer', 'FDM, build volume 220 x 220 x 250 mm, USB / Wi-Fi, typical speed 180 mm/s (max 250 mm/s), accuracy ±0.1 mm, layer height 0.1–0.35 mm, '
    'auto-levelling, PC spring-steel bed, nozzle ≤ 260 °C, power-loss resume, 3.2" colour knob screen, SD card transfer. Open filament system (1.75 mm PLA/ABS); '
    'STL, OBJ, 3MF, AMF files; slicing software included. Comes with nozzle cleaning tools, scraper and spare nozzle.', 1, G_IT)
add('NCERT AR Application', '3D educational videos showing real-life applications, for Grades 5–10 following the NCERT curriculum, across Science, '
    'Physics, Chemistry and Biology, in English, Hindi and Urdu, with manuals for all topics. Perpetual licence; works fully offline after the first download.', 1, G_AR)
add('AR NCERT Manual', '150 AR-compatible pages from NCERT textbooks, organised by grade.', 1, G_AR)
add('Power Extension Board', '5 or more sockets, 5 A safety fuse, 5 m length.', 4, G_IT)
add('Table', 'Foldable, 4 x 2 ft, laminated wood top with wood and MS legs.', 2, G_IT)
add('Plastic Chair', 'Plastic.', 20, G_IT)
add('Almirah', 'Metal CRCA, 50" H x 30" W x 17" D, two fixed shelves, 3" pedestal, painted.', 1, G_IT)
add('Tablet', '10.1" HD (1280 x 800) 400-nit display, 4 GB RAM, 64 GB storage (expandable to 256 GB), Android 13 or higher, octa-core 2.3 GHz, '
    '8 MP rear and 5 MP front camera.', 1, G_IT)
add('Smart Pen', 'Talking pen with built-in speaker, volume buttons, on/off switch, rechargeable, 8 GB storage and charging cable. Works with all 18" x 24" lab charts; '
    'touching any object plays audio in the regional language.', 1, G_AR)
add('Smart Charts (Set of 10, A3)', 'Our Solar System, Phases of the Moon, Life Cycle of a Star, Types of Galaxies, Constellations in the Night Sky, History of Space Exploration, '
    'The Sun – Our Nearest Star, Famous Indian Space Missions, Natural and Artificial Satellites, Black Holes and Neutron Stars. Smart Pen audio in regional language; '
    'AR-compatible with 3D content and audio in Hindi and English.', 1, G_AR, 'Set')
add('Astronomy Space AR Content', 'Poster-triggered AR videos following the NCERT syllabus, English / Hindi switchable, no student personal data collected (DPDP Act): '
    '1. PSLV rocket launch and satellite deployment, 2. Day and night cycle, 3. Change of seasons, 4. Phases of the Moon, 5. Solar System and its planets, '
    '6. Constellations, comets, meteors and meteorites, 7. Artificial satellites.', 1, G_AR)

GROUPS = [G_OBS, G_MOD, G_AR, G_ROCKET, G_PHY, G_MECH, G_GLOW, G_IT]
boq.sort(key=lambda r: GROUPS.index(r['group']))  # stable: keeps source order inside each group
for i, r in enumerate(boq, 1):
    r['sr'] = i
assert len(boq) == 114, len(boq)

E = lambda n: IMG + n + '.webp'
equipment = [
    # (name, image, what, how, use, day)
    ('Dobsonian Telescope (8")', 'telescope', 'A reflecting telescope with a simple rotating base and a large mirror that collects lots of light.',
     'Aim the tube by hand, find the target at low power with the 30 mm eyepiece, then switch to the 9 mm eyepiece or the 2x Barlow to zoom in.',
     'Observe the Moon and planets; run school skywatch evenings and astronomy clubs.', 2),
    ('Solar System Model', 'solar-system-model', 'A tabletop model of the Sun and the eight planets, mounted in order on curved metal arms.',
     'Each planet sits at its place from the Sun, sized and coloured to match the real planet.', 'Helps learners remember planet order and compare sizes, rings and colours.', 1),
    ('Motorized Solar System', 'motorized-solar-system', 'A powered model in which the planets revolve around a glowing Sun on moving arms.',
     'A small motor drives gears so the inner planets go round faster than the outer ones.', 'Shows revolution live and explains why a year is longer on planets farther from the Sun.', 1),
    ('DIY Hanging Solar System Kit', 'hanging-solar-system', 'A make-it-yourself kit to build a hanging Solar System.',
     'Learners prepare each planet, then hang them in order at scaled distances.', 'Builds hands-on skill and makes planet order and relative size easy to remember.', 1),
    ('Longitude–Latitude–Time Zone Globe', 'globe', 'A globe printed with latitude and longitude lines and the world\'s time zones.',
     'Turning the globe shows how each 15° of longitude equals one hour of time difference.', 'Teaches how to locate places and why different countries keep different times.', 1),
    ('Day–Night Model (Electric)', 'day-night', 'An electric model with a lamp as the Sun and a globe as Earth that turns on its axis.',
     'The lamp lights only half the globe; turning it moves places from day into night.', 'Shows clearly why day and night happen and why they change around the world.', 1),
    ('Time Indicator Model (Sundial)', 'sundial', 'A sundial that shows the time of day from the shadow of a pointer.',
     "As the Sun moves across the sky, the pointer's shadow falls on a different hour mark.", 'Explains the apparent motion of the Sun and how people told time before clocks.', 1),
    ('Season Working Model', 'seasons', 'A model of Earth going around the Sun with its axis tilted at 23.5°.',
     'As Earth orbits, the tilt makes each hemisphere lean towards or away from the Sun.', 'Explains why we have summer and winter and why days are longer in summer.', 1),
    ('Phases of Moon Model', 'moon-phases', 'A model showing the Sun, Earth and Moon and the eight phases of the Moon.',
     'Moving the Moon around Earth changes how much of its sunlit half we can see.', 'Explains new moon, full moon and the monthly cycle of waxing and waning.', 1),
    ('Solar–Lunar Eclipse Model', 'eclipse', 'A model that lines up the Sun, Earth and Moon to show solar and lunar eclipses.',
     "When the Moon blocks sunlight it is a solar eclipse; when Earth's shadow covers the Moon, a lunar eclipse.", 'Helps learners understand shadows, alignment and why eclipses are rare.', 1),
    ('Earth Layers Model', 'earth-layers', 'A cut-away model that shows the crust, mantle, outer core and inner core.',
     'Each layer is a different colour and thickness, so learners can see the inside of Earth.', 'Explains the structure of Earth and links to earthquakes and volcanoes.', 1),
    ('"No Stars During Day" Charts', 'no-stars-day', 'Charts comparing the daytime sky and the night sky over the same place.',
     'Sunlight scatters in the air and brightens the sky, so faint starlight cannot be seen.', 'Clears the common idea that stars disappear during the day.', 1),
    ('Constellation Viewer', 'constellation-viewer', 'A hand-held viewer with slides showing well-known star patterns.',
     'Looking through it towards light shows each constellation as bright points in the dark.', 'Helps learners recognise constellations before spotting them in the real sky.', 1),
    ('AR Charts with Tablet', 'ar-charts-tablet', 'A set of printed astronomy charts used with a tablet app.',
     'Pointing the tablet camera at a chart makes a 3D planet or mission appear on screen.', 'Turns flat charts into moving 3D lessons on planets, missions and Indian astronomy heritage.', 1),
    ('NCERT AR Application & Manual', 'ar-ncert-manual', 'An AR app with a manual, mapped to NCERT science and geography chapters.',
     'Scanning a textbook topic opens matching 3D content and short explanations.', 'Supports regular classroom teaching by linking each lesson to a visual model.', 1),
    ('Reflection of Light Kit', 'reflection', 'A kit with a light source and mirrors to study how light bounces off surfaces.',
     'A light beam hits a mirror and reflects at the same angle at which it arrived.', 'Demonstrates the laws of reflection and how mirrors are used in telescopes.', 2),
    ('Newton Colour Disc', 'newton-disc', 'A disc painted with the seven colours of the rainbow that spins on an axle.',
     'When spun fast, the eye blends all the colours together and the disc looks white.', 'Shows that white light is made of seven colours.', 2),
    ('Periscope Kit', 'periscope', 'A tube with two mirrors set at 45° to see over walls and around corners.',
     'Light enters the top, reflects off the first mirror, then the second, and reaches the eye.', 'Explains reflection in real devices like submarine periscopes.', 2),
    ('Kaleidoscope', 'kaleidoscope', 'A tube with angled mirrors and coloured pieces that create changing patterns.',
     'Light reflects many times between the mirrors, repeating the pieces into a symmetrical pattern.', 'Demonstrates multiple reflection and symmetry.', 2),
    ("Newton's 1st Law Kit", 'newton-1', 'A set-up showing an object staying at rest or in motion unless a force acts on it.',
     'When the support is flicked away, the object stays in place and drops straight down.', 'Explains inertia and why passengers jerk forward when a bus stops suddenly.', 2),
    ("Newton's 2nd Law Kit", 'newton-2', 'A set-up to show how force, mass and acceleration are linked.',
     'A stronger push or a lighter mass gives a bigger acceleration.', 'Explains F = ma and why heavier vehicles need more force to start moving.', 2),
    ("Newton's 3rd Law Kit", 'newton-3', "A Newton's cradle: a row of steel balls hanging side by side.",
     'When one ball hits the row, the ball at the other end swings out with equal force.', 'Shows that every action has an equal and opposite reaction, as in rocket launches.', 2),
    ('Floating Ball', 'floating-ball', 'A blower that keeps a light ball floating in a steady stream of air.',
     'Fast-moving air around the ball has lower pressure, which holds the ball in the airflow.', "Demonstrates Bernoulli's principle, the idea behind how aircraft wings create lift.", 2),
    ('Weight on Different Planets Kit', 'planet-weights', 'A set of tubes, one per planet, each weighted to feel like 1 kg on that planet.',
     'Lifting each tube lets learners feel how gravity is stronger or weaker on other planets.', 'Explains the difference between mass and weight.', 2),
    ('PSLV Rocket PVC Model', 'pslv', "A PVC scale model of ISRO's Polar Satellite Launch Vehicle.",
     'It shows the four stages and the strap-on boosters that fire one after another.', 'Explains how PSLV carried Chandrayaan-1 and Mangalyaan into space.', 3),
    ('GSLV Rocket PVC Model Kit', 'gslv', "A PVC model kit of ISRO's Geosynchronous Satellite Launch Vehicle.",
     'It shows the cryogenic upper stage that lifts heavy satellites to high orbits.', 'Explains how GSLV launches communication satellites and missions like Chandrayaan-2.', 3),
    ('SSLV Model – 57 inch', 'sslv', "A 57-inch PVC model of ISRO's Small Satellite Launch Vehicle.",
     'It shows the three solid-fuel stages that put small satellites into low orbit quickly.', 'Helps compare SSLV, PSLV and GSLV by size and payload.', 3),
    ('Rocket Model', 'rocket-model', 'A detailed model showing the main parts of a rocket.',
     'It shows the nose cone, fuel tanks, engines and fins, and how each part helps the rocket fly.', 'Explains how rockets push themselves upward by firing gases down.', 3),
    ('Rocket to Moon Model', 'rocket-to-moon', 'A model of the path a mission takes from Earth to the Moon.',
     'It shows launch, Earth orbit, the transfer to the Moon and the final landing.', 'Explains missions like Chandrayaan-3 step by step.', 3),
    ('Satellite Model', 'satellite', 'A model of an artificial satellite with solar panels and antennas.',
     'Solar panels power the satellite while antennas send and receive signals from Earth.', 'Explains how satellites help with weather, TV, GPS and communication.', 3),
    ('Rocket Kit (Class C Motor)', 'rocket-kit', 'A model rocket kit with a Class C solid-fuel motor for outdoor launches.',
     'The motor burns and pushes hot gas downwards, which drives the rocket upwards.', "Real, supervised launch demonstrations that show Newton's third law in action.", 3),
]
equipment = [{'name': n, 'image': E(i), 'whatItIs': w, 'howItWorks': h, 'use': u, 'trainingDay': d} for n, i, w, h, u, d in equipment]

lab = {
    'id': 'astrophysics-lab',
    'name': 'Astrophysics Lab',
    'category': 'Space & Astronomy',
    'icon': 'Telescope',
    'thumbnail': E('lab-1'),
    'shortDescription': 'A learning space that brings the wonders of the universe into classrooms — telescope, working models, AR charts and rocketry.',
    'fullDescription': ('The Astrophysics Lab makes space science accessible at the school level and inspires students to explore the mysteries of the universe. '
                        'It combines scientific equipment, digital resources and hands-on models so students learn astronomy and astrophysics in an engaging, '
                        'practical way — and experience real-world applications through telescopes, rockets and simulations. These labs prepare young minds '
                        'for opportunities in space research, technology and global scientific advancement.'),
    'targetUsers': ['Schools (Grades 5–10)', 'Students', 'Teachers', 'School education departments'],
    'features': [
        {'title': 'Ignite curiosity', 'text': "Spark students' passion for astronomy with hands-on experience of celestial phenomena."},
        {'title': 'Develop skills', 'text': 'Critical thinking, problem-solving and data analysis through practical astronomy activities.'},
        {'title': 'Expand knowledge', 'text': 'Fundamental astronomy concepts — from the Solar System to the vast expanse of the cosmos.'},
        {'title': 'Promote STEM', 'text': 'Encourage students to pursue STEM fields through the excitement of scientific exploration.'},
        {'title': 'Real sky observation', 'text': '8" Dobsonian telescope to observe the Moon, planets and constellations.'},
        {'title': 'AR charts + NCERT AR app', 'text': 'Planets, missions and Indian astronomy heritage in interactive 3D.'},
        {'title': 'ISRO rocketry', 'text': 'PSLV, GSLV and SSLV models, Gaganyaan space suits and supervised model rocket launches.'},
        {'title': 'QR code on every item + LMS', 'text': 'Digital learning content for the department, principals, teachers and students.'},
    ],
    'subjects': [
        {'subject': 'Astronomy', 'outcome': 'Scientific understanding of celestial phenomena, observational skills and interest in space science careers.'},
        {'subject': 'Physics', 'outcome': 'Laws of motion, gravity and light.'},
        {'subject': 'Maths', 'outcome': 'Applying maths to astronomical calculations and data analysis.'},
        {'subject': 'Earth Science', 'outcome': "Earth's place in the Solar System and its relationship to other celestial bodies."},
        {'subject': 'History', 'outcome': 'The history of astronomy and the contributions of influential astronomers.'},
    ],
    'videos': [
        {'title': 'Students and the motorized solar system', 'url': 'video/astro-planets.mp4', 'poster': 'video/astro-planets.webp',
         'description': 'Students explore planetary motion on the working Solar System model.'},
        {'title': 'Observing through the telescope', 'url': 'video/astro-telescope.mp4', 'poster': 'video/astro-telescope.webp',
         'description': 'Students take turns at the telescope eyepiece.'},
        {'title': 'Inside an astronomy lab', 'url': 'video/astro-lab.mp4', 'poster': 'video/astro-lab.webp',
         'description': 'Telescope, globe, AR charts and ISRO rocket models set up in the lab.'},
        {'title': 'Teacher-led activity', 'url': 'video/astro-teacher.mp4', 'poster': 'video/astro-teacher.webp',
         'description': 'A trained teacher runs a hands-on activity with students.'},
        {'title': 'Students at work', 'url': 'video/astro-students.mp4', 'poster': 'video/astro-students.webp',
         'description': 'Group activity with lab models and teaching aids.'},
        {'title': 'Full lab walkthrough', 'url': '', 'description': '[VIDEO LINK NEEDED] Narrated demo of every station in the Astrophysics Lab.'},
        {'title': 'Telescope assembly & use', 'url': '', 'description': '[VIDEO LINK NEEDED] Assembling, aligning and focusing the 8" Dobsonian telescope.'},
        {'title': 'AR charts & NCERT AR app demo', 'url': '', 'description': '[VIDEO LINK NEEDED] Scanning AR charts and NCERT pages with the tablet.'},
        {'title': 'Model rocket launch', 'url': '', 'description': '[VIDEO LINK NEEDED] Supervised launch with the Class C rocket kit.'},
    ],
    'boqPdf': IMG + 'Robokart-Astrophysics-Lab-BOQ.pdf',
    'boqNote': 'Indicative configuration for one lab. Quantities and specifications can be tailored to your requirement.',
    'boqGroups': [G_OBS, G_MOD, G_AR, G_ROCKET, G_PHY, G_MECH, G_GLOW, G_IT],
    'boq': boq,
    'installations': [
        {'client': 'Department of Basic Education, Govt. of Uttar Pradesh — PM SHRI schools (Astronomy & Social Science Labs)',
         'city': '[CITY NEEDED]', 'state': 'Uttar Pradesh', 'year': '[YEAR NEEDED]', 'labs': '[LAB COUNT NEEDED]', 'photo': 'video/astro-lab.webp'},
        {'client': 'Astro J&K Project — Astrophysics Labs with teacher training', 'city': '[CITY NEEDED]', 'state': 'Jammu & Kashmir',
         'year': '[YEAR NEEDED]', 'labs': '[LAB COUNT NEEDED]', 'photo': ''},
    ],
    'howItWorks': [
        {'step': 1, 'title': 'Supply & installation', 'description': 'Delivery, assembly and installation of all lab equipment at the school.', 'image': E('lab-3')},
        {'step': 2, 'title': 'Live demonstration', 'description': 'On-site demonstration of every item to teachers and students.', 'image': E('lab-1')},
        {'step': 3, 'title': 'Hands-on teacher training', 'description': 'Astronomy models and AR learning; telescope and physics (light, optics, laws of motion); '
         'rocketry and maker activities (3D printing, mechanisms, ISRO launch vehicles, model rocket launch).', 'image': E('ar-charts-tablet')},
        {'step': 4, 'title': 'Digital learning content', 'description': 'QR code on each piece of equipment, training material with structured sessions, '
         'and an LMS for the department, principals, teachers and students.', 'image': E('ar-moon')},
        {'step': 5, 'title': 'Helpdesk, warranty & maintenance', 'description': 'A support team monitors the labs, coordinates and provides real-time support.', 'image': E('lab-4')},
    ],
    'training': [
        {'day': 1, 'title': 'Astronomy Models + AR Learning', 'summary': 'Solar system, Earth, Moon, the day and night sky, AR charts and the NCERT AR app.'},
        {'day': 2, 'title': 'Telescope + Physics', 'summary': "Light and optics, Newton's laws, air pressure, gravity on other planets, Smart Pen charts and the Dobsonian telescope."},
        {'day': 3, 'title': 'Rocketry + Maker Activities', 'summary': '3D printing, gear mechanisms, PSLV / GSLV / SSLV models, Gaganyaan suit and a model rocket launch.'},
    ],
    'equipment': equipment,
    'learningOutcomes': [
        'Explain day and night, seasons, Moon phases and eclipses using working models',
        'Name the planets in order and describe key features of the Sun, Moon, planets and stars',
        'Identify the main parts of a telescope and observe the Moon and planets under supervision',
        'Recognise major constellations and bright objects in the night sky',
        'Read time from a sundial and describe the apparent motion of the Sun',
        "Understand how a rocket works through Newton's laws of motion",
        'Know Indian launch vehicles (PSLV, GSLV, SSLV) and ISRO missions such as Chandrayaan',
        'Demonstrate laws of motion and reflection of light with lab kits',
        'Build simple models: rocket airframe, periscope or hanging solar system',
        'Follow safety rules — never look at the Sun through any optical instrument',
    ],
    'images': [E('lab-1'), E('lab-3'), E('lab-4')],
    'solutionId': 'astronomy',
    'whyTitle': 'Bringing the universe into the classroom',
    'galleryTitle': 'AR charts that come alive in 3D',
    'gallerySub': 'Point the tablet at a chart and the planet, mission or monument appears in 3D with narration.',
    'arCharts': [E(x) for x in ['ar-asteroids', 'ar-charged-solar', 'ar-chandrayaan', 'ar-comets', 'ar-moon', 'ar-nebula', 'ar-earth', 'ar-jupiter',
                                'ar-mars', 'ar-mercury', 'ar-neptune', 'ar-saturn', 'ar-rashi-chakra', 'ar-universe', 'ar-trappist', 'ar-big-bang',
                                'ar-konark', 'ar-iron-pillar', 'ar-sun-temple', 'ar-zodiac']],
}

exec(open('/home/claude/tools/lab_arvr.py', encoding='utf-8').read())
exec(open('/home/claude/tools/lab_tinkering.py', encoding='utf-8').read())
exec(open('/home/claude/tools/lab_sciencepark.py', encoding='utf-8').read())
exec(open('/home/claude/tools/lab_scimath.py', encoding='utf-8').read())
exec(open('/home/claude/tools/lab_fln.py', encoding='utf-8').read())

out = {'_readme': 'Lab Demo data. Add a new lab by appending an object with the same fields to "labs" and rebuilding. Never add prices.',
       'labs': [lab, arvr, tinkering, sciencepark, scimath, fln]}
json.dump(out, open(sys.argv[1], 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
print('ok', len(boq), len(equipment))
