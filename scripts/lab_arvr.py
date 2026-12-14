# AR & VR Lab — from the J&K AR/VR BOQ (no prices), the AR/VR lab film and the VR Teacher App walkthrough.
# Executed inside build_labs.py. Wording is kept neutral: no item counts, no training duration.
A = lambda n: 'labs/ar-vr-lab/' + n + '.webp'

AV_VR, AV_AR, AV_IT = 'Virtual reality', 'Augmented reality', 'Lab infrastructure & devices'
arvr_boq = []
def av(item, spec, group, unit=None):
    arvr_boq.append({'item': item, 'specification': spec, 'quantity': '[QTY NEEDED]', 'unit': unit, 'group': group})

av('Virtual Reality Headset (Standalone / PC Server)', 'Fast-LCD 4K display (2064 x 2208 per eye), 8 GB RAM, 128 GB storage, Snapdragon XR2 Gen 2, customised Fresnel lens, '
   '6 DoF touch controllers, surround sound, gravity sensor, compass, gyroscope, accelerometer and magnetometer.', AV_VR)
av('VR Content', 'Immersive 3D experience videos based on the NCERT syllabus (Grades 5–10) covering general science, physics, chemistry and biology in Hindi and English; '
   'VR 3D tours of monuments such as the Taj Mahal and the Statue of Unity; traffic safety videos; VR tour of Chandrayaan from rocket launch to satellite deployment.', AV_VR)
av('Student App (for VR device)', 'Shows the current activity status of the content being played; playback inside the headset is controlled from the teacher\'s PC / laptop.', AV_VR)
av('Teacher App', 'Content is stored on the PC / laptop, which acts as a server, so lessons play wirelessly without internet. Authorised-user access, list of online headsets '
   'and their content upload status, play / pause / stop, volume, forward and rewind. Headsets can be added or removed and modules added or updated without updating every headset.', AV_VR)
av('Wi-Fi Router', 'Dual-band wireless router, multi-mode, 4 antennas, IPv6 supported, far-reaching coverage.', AV_IT)
av('Student Stool', 'Stools for students.', AV_IT)
av('Teacher Chair', 'Comfortable chair for the teacher while controlling the students\' VR devices.', AV_IT)
av('Teacher Table', 'Table for the teacher\'s laptop while controlling the students\' VR devices.', AV_IT)
av('NCERT AR App', 'AR mobile application: scanning pictures in the grade-wise manuals plays matching educational 3D videos showing real-life applications. '
   'NCERT curriculum, Grades 5–10, Science, Physics, Chemistry and Biology, every video in Hindi and English.', AV_AR)
av('AR NCERT Manual', 'Pages from NCERT textbooks compatible with the AR application, arranged grade-wise.', AV_AR)
av('AR Interactive Charts App', 'Scan the interactive charts to see animated 3D models in the room; Hindi and English with instant switching; move, rotate and scale models '
   'and use them as components in practical AR mode.', AV_AR)
av('Physics Interactive Charts', 'Electric symbols, Ohm\'s law, the Solar System, propagation of sound, magnets and their properties, distance–time and velocity–time graphs, '
   'gravitational force, electric generator / induction, right-hand thumb and Fleming\'s left-hand rules, effect of wind / heat on air pressure.', AV_AR)
av('Chemistry Interactive Charts', 'Periodic table, pH scale, structure of the atom, states of matter, redox reactions, Bernoulli\'s principle, Briggs–Rauscher oscillating reaction, '
   'galvanic cell, crystallisation and convection of heat.', AV_AR)
av('Biology Interactive Charts', 'Human anatomy, frog life cycle, structure and function of flowers, photosynthesis, human embryo and fetal development, human cells, '
   'food pyramid, cell division (mitosis), normal eye anatomy and defects, evolutionary timeline.', AV_AR)
av('AR Flashcards App', 'Scanning an AR card shows a 3D model on the card with narration and music.', AV_AR)
av('AR Flashcards', 'Alphabet, Varnamala, number, and shapes & colours cards compatible with the AR Flashcards app.', AV_AR)
av('AR Operator Interactive Cards', 'Number and maths-operator cards: AR quiz with multiple-choice answers and AR calculator that shows the result.', AV_AR)
av('World Globe with AR', 'AR globe kit with wonders across animals, cultures, monuments, inventions, maps and cuisines; facts on geography, environment, general knowledge '
   'and social science. 10-inch globe on a stand, durable plastic. Android and iOS app with information, quizzes and puzzles. Includes ink stamp and passport book with country stickers.', AV_AR)
av('Mars Globe with AR', 'AR Mars globe kit: Martian landforms, Mars missions and spacecraft with launch details, onboard equipment and discoveries. 10-inch globe on a stand; '
   'Android and iOS app with information, quizzes and puzzles.', AV_AR)
av('AR Based Maps', 'World maps with facts on continents, animals, oceans, countries, flags, currencies and monuments; India maps with states, capitals, monuments, wildlife, '
   'rivers and mountains. Android app and instruction manual.', AV_AR)
av('Extension Board', 'Extension boards to charge the VR devices, tablets and laptop.', AV_IT)
av('Laptop', 'Intel Core i3 13th Gen or higher, 16 GB RAM, 512 GB SSD, 14" FHD anti-glare display, Wi-Fi 6 + BT 5.2, HD webcam with privacy shutter, '
   'spill-resistant keyboard, Windows 11 Home, 3-year on-site warranty, Make in India.', AV_IT)
av('Tablet', 'Android 13 or higher, octa-core processor, 4 GB RAM, 64 GB storage (expandable), 10.1" WUXGA display, 8 MP front and 16 MP rear camera, 4G, Wi-Fi, BT 5.0, GPS, '
   '7100 mAh battery with fast charger, metal body, smart flip cover, Make in India.', AV_IT)
for i, r in enumerate(arvr_boq, 1):
    r['sr'] = i

arvr_kits = [
    ('VR Headset', 'vr-headset', 'A standalone virtual reality headset with a high-resolution display and two hand controllers.',
     'The student wears it and the lesson streams from the teacher\'s laptop over the lab Wi-Fi; the controllers let them look around, point and interact.',
     'Students step inside a 3D lesson instead of reading about it.', 1),
    ('VR Content Library', 'vr-content', 'Immersive 3D lessons based on the NCERT syllabus for science, physics, chemistry and biology, in Hindi and English.',
     'The teacher picks the grade, subject, chapter and lesson, and it plays on every headset together.',
     'Turns textbook topics into experiences students can walk through.', 1),
    ('VR Tours & Missions', 'vr-tour', 'Virtual tours of monuments such as the Taj Mahal and the Statue of Unity, a Chandrayaan journey from launch to orbit, and road-safety lessons.',
     'Students are placed inside the scene in 360°, with narration guiding them.', 'Brings history, space missions and safe road habits into the classroom.', 1),
    ('VR Teacher App', 'app-control', 'The laptop app that runs the whole VR class.',
     'Lessons are stored on the laptop, which acts as the server. The teacher sees which headsets are online, sends the lesson, and controls play, pause, volume, rewind and skip for everyone.',
     'One teacher keeps the whole class on the same moment of the lesson — no internet needed.', 1),
    ('Student App', 'vr-student', 'The app on each headset that receives the lesson.',
     'It shows what is playing and follows the teacher\'s commands automatically.', 'Students simply wear the headset and learn; there are no menus to manage.', 1),
    ('Wi-Fi Router', 'wifi-router', 'A dual-band router that creates the lab\'s own wireless network.',
     'It links the teacher\'s laptop with every headset inside the room.', 'Lessons play smoothly even where the school has no internet.', 1),
    ('Tablet for AR', 'ar-solar', 'A tablet used with the lab\'s AR apps.',
     'Pointing its camera at a chart, card, globe, map or textbook page brings up a 3D model or animation.', 'Lets every group explore AR content hands-on.', 2),
    ('NCERT AR App & Manual', 'ncert-ar', 'An AR app with a manual of NCERT textbook pages, arranged grade-wise.',
     'Scanning a page plays a 3D video that shows the concept and its real-life use, in Hindi or English.', 'Links each lesson to a visual explanation.', 2),
    ('Physics AR Charts', 'physics-chart', "Interactive charts on electricity, Ohm's law, motion graphs, sound, magnets, gravity and more.",
     'Scanning a chart opens a 3D experiment that students can move, rotate and run.', 'Makes abstract physics visible and experimental.', 2),
    ('Chemistry AR Charts', 'chemistry-chart', 'Interactive charts on the periodic table, pH scale, atomic structure, states of matter and chemical reactions.',
     'Scanning a chart shows the reaction or structure unfolding in 3D.', 'Shows what happens at the level of atoms and molecules.', 2),
    ('Biology AR Charts', 'biology-chart', 'Interactive charts on human anatomy, life cycles, plants, cells, the food pyramid and the human eye.',
     'Scanning a chart opens detailed 3D models students can explore part by part.', 'Brings body systems and living processes to life.', 2),
    ('AR Flashcards', 'ar-flashcards', 'Alphabet, Varnamala, number, and shapes & colours cards for young learners.',
     'Scanning a card shows a 3D model on it with narration and music.', 'Builds early literacy and numeracy through play.', 2),
    ('AR Operator Cards', 'ar-operator-cards', 'Number and maths-operator cards.',
     'Scan a sum (for example 2 + 1): the quiz mode offers answer choices and the calculator mode shows the result.', 'Makes arithmetic practice interactive.', 2),
    ('AR World Globe', 'ar-globe', 'A globe that comes alive with animals, cultures, monuments, inventions, maps and cuisines.',
     'Scanning the globe with the app shows 3D content, facts, quizzes and puzzles; a passport and stamp add to the fun.', 'Makes geography and general knowledge exploratory.', 3),
    ('AR Mars Globe', 'mars-globe', 'A Mars globe with Martian landforms, missions and spacecraft.',
     'The app shows each landform and mission in 3D with launch details and discoveries.', 'Sparks interest in space science and exploration.', 3),
    ('AR Maps', 'ar-maps', 'World and India maps that work with an AR app.',
     'Scanning a map shows facts on countries, flags, states, capitals, monuments, wildlife and rivers.', 'Turns map reading into discovery.', 3),
]
arvr_kits = [{'name': n, 'image': A(i), 'whatItIs': w, 'howItWorks': h, 'use': u, 'trainingDay': d} for n, i, w, h, u, d in arvr_kits]

arvr = {
    'id': 'ar-vr-lab',
    'solutionId': 'ar-vr',
    'name': 'AR & VR Lab',
    'category': 'Immersive learning',
    'icon': 'Glasses',
    'thumbnail': A('lab-1'),
    'shortDescription': 'Immersive VR lessons the teacher controls from one laptop, plus AR charts, cards, globes and maps that bring textbooks to life.',
    'fullDescription': ('The AR & VR Lab gives students immersive experiences that bring learning to life. With VR headsets they step inside NCERT-based science lessons, '
                        'virtual tours of monuments and space missions, all controlled by the teacher from one laptop over the lab\'s own Wi-Fi — no internet needed. '
                        'With AR, charts, flashcards, globes, maps and textbook pages turn into 3D models and animations on a tablet, in Hindi and English.'),
    'targetUsers': ['Schools', 'Students', 'Teachers', 'School education departments'],
    'features': [
        {'title': 'Immersive learning', 'text': 'Lessons students can step into, not just read about.'},
        {'title': 'Interactive exploration', 'text': 'AR places digital 3D models on charts, cards and globes so students can visualise and interact with them.'},
        {'title': 'Enhanced understanding', 'text': 'Builds comprehension and spatial reasoning, and encourages active participation.'},
        {'title': 'Hindi and English', 'text': 'Content in both languages, with instant switching in the AR apps.'},
        {'title': 'Teacher-controlled VR class', 'text': 'One laptop sends the lesson to every headset and controls playback for the whole class.'},
        {'title': 'Works without internet', 'text': 'Lessons are stored on the laptop and stream over the lab\'s own Wi-Fi.'},
        {'title': 'NCERT-aligned', 'text': 'VR and AR content mapped to NCERT science chapters.'},
        {'title': 'AR across subjects', 'text': 'Science charts, language and number flashcards, maths cards, globes and maps.'},
    ],
    'subjects': [
        {'subject': 'Science', 'outcome': 'Physics, chemistry and biology concepts through 3D lessons, experiments and models.'},
        {'subject': 'Maths', 'outcome': 'Numbers, shapes and arithmetic practice with AR cards, quiz and calculator.'},
        {'subject': 'Languages', 'outcome': 'Alphabet and Varnamala with narrated AR flashcards.'},
        {'subject': 'Social Science', 'outcome': 'Maps, countries, states, monuments and cultures with AR globes, maps and VR tours.'},
        {'subject': 'Life skills', 'outcome': 'Road-safety habits through VR scenarios.'},
    ],
    'videos': [
        {'title': 'AR & VR Lab — film', 'url': 'video/arvr-lab-film.mp4', 'poster': 'video/arvr-lab-film.webp',
         'description': 'The complete lab: AR on charts, globes and textbooks, and a full VR class (Hindi narration — unmute to listen).'},
        {'title': 'VR Teacher App walkthrough', 'url': 'video/arvr-teacher-app.mp4', 'poster': 'video/arvr-teacher-app.webp',
         'description': 'How the teacher connects headsets, chooses a lesson, uploads it and controls the class.'},
        {'title': 'A VR class in session', 'url': 'video/arvr-class.mp4', 'poster': 'video/arvr-class.webp', 'description': 'Students explore a VR lesson together.'},
        {'title': 'AR world globe', 'url': 'video/arvr-globe.mp4', 'poster': 'video/arvr-globe.webp', 'description': 'Scanning the globe brings animals and places to life.'},
        {'title': 'AR science charts', 'url': 'video/arvr-charts.mp4', 'poster': 'video/arvr-charts.webp', 'description': 'Students scan the biology wall charts with a tablet.'},
        {'title': 'Teacher at the controls', 'url': 'video/arvr-teacher.mp4', 'poster': 'video/arvr-teacher.webp', 'description': 'The teacher runs the VR class from one laptop.'},
        {'title': 'AR on a tablet', 'url': 'video/arvr-tablet.mp4', 'poster': 'video/arvr-tablet.webp', 'description': 'Interactive AR experiment on the tablet.'},
    ],
    'boqGroups': [AV_VR, AV_AR, AV_IT],
    'boq': arvr_boq,
    'installations': [
        {'client': 'AR & VR Lab — Silvassa (featured in our lab film)', 'city': 'Silvassa', 'state': 'Dadra & Nagar Haveli and Daman & Diu', 'year': '[YEAR NEEDED]',
         'labs': '[LAB COUNT NEEDED]', 'photo': A('lab-2')},
        {'client': 'Madhya Pradesh schools — Robotics & AR/VR Labs', 'city': '[CITY NEEDED]', 'state': 'Madhya Pradesh', 'year': '[YEAR NEEDED]',
         'labs': '[LAB COUNT NEEDED]', 'photo': ''},
    ],
    'howItWorks': [
        {'step': 1, 'title': 'Supply & installation', 'description': 'Headsets, laptop, Wi-Fi, tablets and AR kits are delivered, set up and demonstrated to teachers.', 'image': A('lab-2')},
        {'step': 2, 'title': 'Connect', 'description': 'Open the Teacher App on the laptop and the VR app on each headset; the headsets join over the lab Wi-Fi.', 'image': A('app-connect')},
        {'step': 3, 'title': 'Choose & upload', 'description': 'Pick the grade, subject, chapter and lesson, choose English or Hindi, and send it to every headset.', 'image': A('app-choose')},
        {'step': 4, 'title': 'Start & control', 'description': 'Start the lesson on all headsets together; play, pause, adjust volume, rewind or skip for the whole class.', 'image': A('app-control')},
        {'step': 5, 'title': 'Explore with AR', 'description': 'Students scan charts, cards, globes, maps and NCERT pages with the tablet to see 3D models and animations.', 'image': A('lab-4')},
    ],
    'training': [
        {'day': 1, 'title': 'Running a VR class', 'summary': 'Connecting headsets, choosing and uploading lessons, and controlling playback from the Teacher App.'},
        {'day': 2, 'title': 'Teaching with AR', 'summary': 'NCERT AR app and manual, physics, chemistry and biology AR charts, flashcards and operator cards.'},
        {'day': 3, 'title': 'Exploring the world', 'summary': 'AR world globe, Mars globe and AR maps for geography, space and general knowledge.'},
    ],
    'equipment': arvr_kits,
    'learningOutcomes': [
        'Understand science concepts through immersive, NCERT-aligned 3D lessons',
        "Visualise experiments such as Ohm's law, motion graphs and chemical reactions with AR charts",
        'Explore human anatomy, cells and life cycles with interactive 3D models',
        'Experience monuments and a space mission through virtual tours',
        'Learn and follow road-safety rules through VR scenarios',
        'Learn alphabets, Varnamala, numbers, shapes and colours with AR flashcards',
        'Practise arithmetic with AR quiz and calculator cards',
        'Locate countries, states, monuments and wildlife using AR globes and maps',
        'Learn comfortably in Hindi or English',
    ],
    'images': [A('lab-1'), A('lab-2'), A('lab-3'), A('lab-4')],
    'whyTitle': 'Learning students can step into',
    'galleryTitle': 'AR and VR in action',
    'gallerySub': 'Science charts, textbook pages and globes come alive on the tablet, while VR takes the class to places and missions.',
    'arCharts': [A(x) for x in ['ar-solar', 'ar-electric', 'ar-bio-chart', 'ar-physics-chart', 'ar-globe', 'vr-content', 'vr-tour', 'ncert-ar', 'teacher-laptop', 'teacher-app-class']],
}
