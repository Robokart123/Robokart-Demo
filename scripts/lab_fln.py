# FLN & TLM Lab — kit photos supplied by the user in chat (7 kits); description from the company site's FLN section.
# Neutral wording: no item counts, no quantities, no training durations.
F = lambda n: 'labs/fln-tlm-lab/' + n + '.webp'

fln_kits = [
    ('Counting Beads', F('counting-beads'), 'Colourful beads with a string for threading.',
     'Children thread, count and sort the beads by colour, and copy or make their own patterns.',
     'Counting, colours, patterns and finger control for early writing.'),
    ('3D Shapes', F('3d-shapes'), 'Wooden solid shapes such as cubes, cylinders, cones and spheres.',
     'Children hold, compare and name each shape, and find shapes like them in the world around them.',
     'Recognising solid shapes and their faces, edges and corners.'),
    ('Abacus Kit', F('abacus-kit'), 'A wooden abacus with coloured beads on upright rods.',
     'Children move beads up and down the rods to show numbers and work out sums.',
     'Counting, place value, adding and taking away.'),
    ('Finger Puppet', F('finger-puppet'), 'Soft animal finger puppets.',
     'Children wear the puppets to tell stories, act out conversations and name animals.',
     'Speaking, listening, new words and storytelling.'),
    ('Fraction Kit', F('fraction-kit'), 'Circle fraction pieces in two colours that fit together into a whole circle.',
     'Children put pieces together to make a whole and compare halves, quarters and smaller parts.',
     'Early fractions — parts of a whole.'),
    ('3D Alphabets', F('3d-alphabets'), 'Wooden capital letters from A to Z.',
     'Children trace, name and arrange the letters, and put them together to make simple words.',
     'Letter recognition, letter sounds and first words.'),
    ('Number Balance', F('number-balance'), 'A balance beam with numbered pegs and weights.',
     'Children hang weights on the numbers and watch the beam tip or balance.',
     'Comparing numbers, equality, and adding numbers to balance both sides.'),
]
fln_kits = [{'name': n, 'image': i, 'whatItIs': w, 'howItWorks': h, 'use': u, 'trainingDay': 1} for n, i, w, h, u in fln_kits]

fln = {
    'id': 'fln-tlm-lab',
    'solutionId': 'fln',
    'name': 'FLN & TLM Lab',
    'category': 'Foundational learning',
    'icon': 'Baby',
    'thumbnail': F('lab-1'),
    'shortDescription': 'Teaching-learning material that builds strong early literacy and numeracy through play.',
    'fullDescription': ('The years between 3 and 7 are crucial for a strong foundation in literacy and numeracy. These skills drive academic '
                        "success and play a vital role in children's overall development and well-being. The FLN & TLM Lab gives children "
                        'hands-on, colourful material to count, compare, build shapes, learn letters and tell stories — learning by playing.'),
    'targetUsers': ['Anganwadi centres', 'Balvatika and primary classes', 'Teachers', 'School education departments'],
    'features': [
        {'title': 'Improved teacher effectiveness', 'text': 'Ready teaching-learning material helps teachers deliver better, more engaging lessons.'},
        {'title': 'Increased student engagement', 'text': 'Interactive tools and activities keep children motivated and involved.'},
        {'title': 'Reduced dropout rates', 'text': 'Early success builds confidence and encourages children to stay in school.'},
        {'title': 'Learning through play', 'text': 'Beads, puppets, letters and shapes turn lessons into games.'},
        {'title': 'Numeracy by hand', 'text': 'Abacus, number balance and fraction pieces make numbers concrete.'},
        {'title': 'Literacy and language', 'text': 'Wooden letters and finger puppets build letter sounds, words and speaking.'},
    ],
    'subjects': [
        {'subject': 'Numeracy', 'outcome': 'Counting, place value, comparing numbers, adding, taking away and early fractions.'},
        {'subject': 'Literacy', 'outcome': 'Letter recognition, letter sounds and first words.'},
        {'subject': 'Language', 'outcome': 'Speaking, listening, new words and storytelling.'},
        {'subject': 'Shapes & patterns', 'outcome': 'Solid shapes, colours and patterns.'},
    ],
    'videos': [
        {'title': 'FLN & TLM Lab — film', 'url': '', 'poster': '', 'description': '[VIDEO LINK NEEDED]'},
    ],
    'boq': [],
    'installations': [
        {'client': '[INSTALLATION DETAILS NEEDED]', 'city': '[CITY NEEDED]', 'state': '[STATE NEEDED]', 'year': '[YEAR NEEDED]', 'photo': ''},
    ],
    'howItWorks': [
        {'step': 1, 'title': 'Supply & set-up', 'description': 'Kits are delivered and arranged in a colourful learning corner.', 'image': ''},
        {'step': 2, 'title': 'Play', 'description': 'Children explore the material freely and get comfortable with it.', 'image': ''},
        {'step': 3, 'title': 'Learn', 'description': 'The teacher guides activities on numbers, letters, shapes and stories.', 'image': ''},
        {'step': 4, 'title': 'Practise', 'description': 'Children repeat activities in pairs and small groups.', 'image': ''},
        {'step': 5, 'title': 'Grow', 'description': 'Strong foundations for reading, writing and maths in later grades.', 'image': ''},
    ],
    'training': [],
    'equipment': fln_kits,
    'learningOutcomes': [
        'Count objects and show numbers on an abacus',
        'Compare numbers and find equal amounts on a number balance',
        'Add and take away small numbers',
        'Understand halves and quarters as parts of a whole',
        'Recognise letters and their sounds, and build first words',
        'Name and describe common solid shapes',
        'Spot, copy and make colour patterns',
        'Speak with confidence and tell simple stories',
    ],
    'images': [],
    'whyTitle': 'Strong foundations, through play',
    'galleryTitle': 'Grade-wise kits',
    'gallerySub': 'Kits put together for each early grade.',
    'arCharts': [F('grade-1'), F('grade-2'), F('grade-3'), F('grade-4')],
}
