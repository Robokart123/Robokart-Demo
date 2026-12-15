/**
 * ROBOKART — SINGLE SOURCE OF TRUTH FOR WEBSITE CONTENT
 * ----------------------------------------------------
 * Every fact, number, contact detail and photo caption shown on the website
 * lives in this file. Edit here, rebuild, and both the website and the
 * Windows app pick up the change. See docs/UPDATING-CONTENT.md.
 *
 * Source documents: Robokart Brochure (A4, print) and Robokart Intro Deck.
 * Nothing here should be added unless it is documented and verified.
 */

export const img = (name: string) => `images/${name}.webp`
export const imgSm = (name: string) => `images/${name}-sm.webp`
export const eq = (name: string) => `equipment/${name}.webp`

export const company = {
  name: 'Robokart',
  tagline: 'Share what you do',
  promise: 'Smart Learning for a Digital World',
  mission: 'Transform kids from consumers to creators of technology.',
  founded: 2014,
  website: 'https://robokart.com',
  address: {
    lines: ['Plot No 116 RCS-6, Shivkrupa CHS, Gorai 1', 'Borivali West, Mumbai, Maharashtra 400091'],
    mapQuery: 'Shivkrupa CHS, Gorai 1, Borivali West, Mumbai 400091',
  },
  contacts: [
    {
      label: 'Business enquiries',
      person: 'Abhishek Rane',
      phone: '+91 91525 58593',
      email: 'abhishek@robokart.com',
    },
    {
      label: 'Job enquiries',
      person: 'Vaidehi Rane',
      phone: '+91 72080 15525',
      email: 'hr@robokart.com',
    },
    {
      label: 'Operations enquiries',
      person: 'Ankita Maral',
      phone: '+91 95031 34540',
      email: 'ankita@robokart.com',
    },
  ],
  /** Number used for the floating WhatsApp button (digits only, with country code). */
  whatsapp: '919152558593',
  /** Primary inbox for enquiries (used by the form fallback and mailto links). */
  enquiryEmail: 'abhishek@robokart.com',
  /** Company profile PDF in /public. Set to '' to hide the download buttons. */
  profilePdf: 'Robokart-Company-Profile.pdf',
  /** Social profiles (from robokart.com). Empty entries are hidden. */
  social: {
    youtube: 'https://www.youtube.com/robokart',
    instagram: 'https://www.instagram.com/robokartindia/',
    facebook: 'https://www.fb.com/robokartindia',
    x: 'https://www.twitter.com/robokart',
    linkedin: '',
  },
  playStore: 'https://play.google.com/store/apps/details?id=com.robokart_app.robokart_robotics_app',
}

/** Headline figures — from the brochure ("About Us") and deck ("Milestones"). */
export const stats = [
  { value: 2014, prefix: '', suffix: '', label: 'Year founded', plain: true },
  { value: 20, prefix: '', suffix: 'L+', label: 'Students trained' },
  { value: 10000, prefix: '', suffix: '+', label: 'Labs set up' },
  { value: 70, prefix: '', suffix: '+', label: 'Cities across India' },
  { value: 6500, prefix: '', suffix: '+', label: 'Institutes covered, incl. IITs & NITs' },
  { value: 15000, prefix: '', suffix: '+', label: 'Teachers trained' },
]

export const about = {
  heading: 'Hands-on technology education, delivered at national scale.',
  paragraphs: [
    'Since 2014, Robokart has helped schools and institutions across India move from textbook theory to hands-on making. We set up learning labs in Robotics, STEM, 3D Printing, Drones, AI, IoT, AR and VR — and train the teachers and students who use them.',
    'Our R&D team of experts has developed a comprehensive curriculum, and we run regular online and offline training sessions and workshops to introduce teachers and students to new technology.',
    'We work with State Governments, Municipal Corporations and private agencies, and our programmes have reached more than 6,500 institutes — including IITs, NITs, private universities and engineering colleges.',
  ],
  topics: ['Robotics', 'STEM', '3D Printing', 'Drones', 'AI', 'IoT', 'AR', 'VR'],
}

/** "Filling Gaps in Learning" — deck slide 4. */
export const purpose = [
  {
    icon: 'Globe',
    title: 'Bridge the digital divide',
    text: 'Labs give students in underprivileged areas access to modern tools and technology, ensuring equal learning opportunities.',
  },
  {
    icon: 'Hand',
    title: 'Make learning hands-on',
    text: 'Practical learning turns abstract textbook concepts into real-world applications, improving understanding and retention.',
  },
  {
    icon: 'Sparkles',
    title: 'Boost confidence and curiosity',
    text: 'Students build projects, solve problems and explore independently — nurturing innovation, creativity and self-belief.',
  },
  {
    icon: 'Lightbulb',
    title: 'Enable entrepreneurship',
    text: 'Students prototype ideas, develop solutions to local problems and learn entrepreneurial thinking early on.',
  },
  {
    icon: 'Target',
    title: 'Align with national goals',
    text: 'Supports NEP 2020 and Digital India by bringing technology and experiential learning into mainstream education.',
  },
]

export type Solution = {
  id: string
  icon: string
  title: string
  short: string
  description: string
  benefits: { title: string; text: string }[]
  equipment: { name: string; image?: string }[]
  photos: { src: string; alt: string }[]
  /** Short silent clips in /public/video — first one plays on hover. */
  clips?: string[]
}

/** Lab solutions — deck slides 5–33 and brochure "Offerings". */
export const solutions: Solution[] = [
  {
    id: 'stem',
    clips: ['atl-circuit', 'atl-pi', 'atl-car', 'atl-kits'],
    icon: 'Bot',
    title: 'STEM, AI, Tinkering & Robotics Labs',
    short: 'Atal Tinkering, STEAM, coding, robotics, IoT, drones and 3D printing.',
    description:
      'The STEM Lab fosters hands-on learning and experimentation across disciplines, so students apply what they learn to practical, real-world scenarios.',
    benefits: [
      { title: 'Science, technology, engineering & math', text: 'Hands-on experimentation across disciplines, applied to real-world problems.' },
      { title: 'Creativity & innovation', text: 'Students explore their passions, think critically and discover new ways to solve problems.' },
      { title: 'Future-ready skills', text: 'Problem-solving, critical thinking and collaboration for the careers ahead.' },
    ],
    equipment: [
      { name: 'Robotics & IoT', image: eq('eq-iot-kit') },
      { name: 'DIY Electronics Kits', image: eq('eq-diy-kit') },
      { name: 'Electronic Components', image: eq('eq-electronics') },
      { name: '3D Printing & Prototyping', image: eq('eq-3d-printer') },
      { name: 'Drone Technology', image: eq('eq-drone') },
      { name: 'Mechanical Components', image: eq('eq-mechanical') },
      { name: 'Safety Equipment', image: eq('eq-safety') },
      { name: 'Coding Applications & AI/ML' },
    ],
    photos: [
      { src: 'lab-stem-innovator', alt: 'Robokart STEM lab with workstations, 3D printer and "I am an innovator" wall' },
      { src: 'students-robotics-kit', alt: 'Students assembling a robotics kit in a Robokart lab' },
      { src: 'students-building-model', alt: 'Students building a model using a project manual' },
      { src: 'lab-stem-wide', alt: 'Wide view of a fully equipped STEM lab' },
    ],
  },
  {
    id: 'astronomy',
    clips: ['astro-planets', 'astro-lab', 'astro-telescope', 'astro-rover'],
    icon: 'Telescope',
    title: 'Space & Astronomy Labs',
    short: 'Telescopes, solar-system models, satellites, rockets and AR.',
    description:
      'Students delve into the mysteries of the cosmos through hands-on experiences and advanced technology. The lab facilitates research projects and fosters a love of astronomy and space exploration.',
    benefits: [
      { title: 'Hands-on learning', text: 'Experiential learning through observation and experimentation.' },
      { title: 'Improved understanding', text: 'Practical knowledge of astrophysics and a growing passion for space science.' },
    ],
    equipment: [
      { name: 'Telescope', image: eq('eq-telescope') },
      { name: 'Solar & Lunar Apparatus', image: eq('eq-solar-system') },
      { name: 'Satellite Model', image: eq('eq-satellite') },
      { name: 'Globe Models', image: eq('eq-globe') },
      { name: 'Rocket', image: eq('eq-rocket') },
      { name: 'Astronaut Suit for Students', image: eq('eq-astronaut-suit') },
      { name: 'Solar Equipment', image: eq('eq-solar-kit') },
      { name: 'Augmented Reality' },
    ],
    photos: [
      { src: 'lab-astronomy-starry', alt: 'Robokart astronomy lab with a star-painted ceiling and planet displays' },
      { src: 'lab-astronomy-blue', alt: 'Astronomy lab with planetary posters and models' },
      { src: 'lab-astronomy-hall', alt: 'Astronomy lab interior' },
    ],
  },
  {
    id: 'ar-vr',
    clips: ['vr-solar', 'astro-vr', 'vr-headset', 'vr-cards', 'vr-flower', 'vr-earth'],
    icon: 'Glasses',
    title: 'AR & VR Labs',
    short: 'NCERT-based AR, 250+ VR videos, AR cards and interactive charts.',
    description:
      'The AR/VR Lab gives students immersive experiences that bring learning to life — exploring science topics and historical sites, dissecting virtual organs and designing complex structures in a virtual environment.',
    benefits: [
      { title: 'Immersive learning', text: 'Lessons students can step into, not just read about.' },
      { title: 'Interactive exploration', text: 'AR overlays digital information on the real world so students can visualise and interact with objects.' },
      { title: 'Enhanced understanding', text: 'Builds comprehension and spatial reasoning, and encourages active participation.' },
    ],
    equipment: [
      { name: 'VR Headsets', image: eq('eq-vr-headset') },
      { name: 'AR Cards & Interactive Charts', image: eq('eq-ar-card') },
      { name: 'Laptops & Tablets', image: eq('eq-laptop-tablet') },
      { name: 'NCERT-based AR' },
      { name: 'NCERT-based 250+ VR Videos' },
    ],
    photos: [
      { src: 'students-vr-headsets', alt: 'Students exploring lessons on VR headsets' },
      { src: 'ar-card', alt: 'Augmented reality card bringing a 3D scene to life' },
    ],
  },
  {
    id: 'math-science',
    icon: 'FlaskConical',
    title: 'Math & Science Kits and Labs',
    short: 'Physics, chemistry, biology and mathematics apparatus.',
    description:
      'Complete laboratories and kits for physics, chemistry, biology and mathematics, so students can verify concepts through their own experiments.',
    benefits: [
      { title: 'Learning by doing', text: 'Concepts from the syllabus become experiments students carry out themselves.' },
      { title: 'All four subjects', text: 'Physics, chemistry, biology and mathematics in one coordinated set-up.' },
    ],
    equipment: [
      { name: 'Microscope', image: eq('eq-microscope') },
      { name: 'Biology Apparatus', image: eq('eq-anatomy') },
      { name: 'Mathematical Theorems', image: eq('eq-pythagoras') },
      { name: 'Algebraic Formulae', image: eq('eq-math-formulas') },
      { name: 'Chemistry Apparatus', image: eq('eq-molecules') },
      { name: 'Physics Apparatus', image: eq('eq-robotics-kit') },
    ],
    photos: [
      { src: 'students-geometry', alt: 'Students building 3D geometry models in a math lab' },
      { src: 'students-math-lab', alt: 'Students working with math manipulatives' },
    ],
  },
  {
    id: 'science-park',
    clips: ['park-dna', 'park-archimedes', 'park-pipes', 'park-floor', 'park-pythagoras', 'park-motion', 'park-wide'],
    icon: 'Trees',
    title: 'Science & Maths Park',
    short: 'Outdoor physics, chemistry and biology corners.',
    description:
      'The Outdoor Science Park connects students to the natural world and builds a deeper understanding of environmental science, biology and ecology.',
    benefits: [
      { title: 'Hands-on exploration', text: 'A unique outdoor learning environment for science.' },
      { title: 'Practical learning', text: 'Real-world physics — motion, gravity and forces — made easy to understand.' },
      { title: 'Creative problem solving', text: 'Outdoor experiments build adaptability and critical thinking.' },
    ],
    equipment: [
      { name: 'Physics Corner', image: eq('eq-science-park-physics') },
      { name: 'Chemistry Corner', image: eq('eq-science-park-chem') },
      { name: 'Biology Corner', image: eq('eq-dna') },
      { name: 'Outdoor Equipment', image: eq('eq-science-park-swing') },
    ],
    photos: [{ src: 'science-park', alt: 'Robokart science park equipment installed outdoors' }],
  },
  {
    id: 'fln',
    icon: 'Baby',
    title: 'FLN, TLM & Amrit Anganwadi',
    short: 'Foundational literacy & numeracy kits for Grades 1–4.',
    description:
      'The years between 3 and 7 are crucial for a strong foundation in literacy and numeracy. These skills drive academic success and play a vital role in children’s overall development and well-being.',
    benefits: [
      { title: 'Improved teacher effectiveness', text: 'Modern tools and training help educators deliver better, more engaging lessons.' },
      { title: 'Increased student engagement', text: 'Interactive tools and activities keep children motivated and involved.' },
      { title: 'Reduced dropout rates', text: 'Early success builds confidence and encourages children to stay in school.' },
    ],
    equipment: [
      { name: 'Grade 1 Kit', image: eq('eq-fln-grade1') },
      { name: 'Grade 2 Kit', image: eq('eq-fln-grade2') },
      { name: 'Grade 3 Kit', image: eq('eq-fln-grade3') },
      { name: 'Grade 4 Kit', image: eq('eq-fln-grade4') },
    ],
    photos: [{ src: 'fln-tlm-lab', alt: 'Colourful FLN / TLM learning space' }],
  },
  {
    id: 'music',
    icon: 'Music',
    title: 'Music & Band Instruments',
    short: 'Indian and western instruments, and school band sets.',
    description:
      'Equipment for school music rooms and bands — from Indian classical instruments to string instruments and pipe-band drums.',
    benefits: [
      { title: 'Indian & western', text: 'Classical Indian instruments alongside western string and band instruments.' },
      { title: 'Ready for the stage', text: 'Complete band sets for school events and parades.' },
    ],
    equipment: [],
    photos: [
      { src: 'music-band-pipe', alt: 'School pipe band performing with drums' },
      { src: 'music-band-indian', alt: 'Students playing tabla and Indian instruments' },
      { src: 'music-band-strings', alt: 'Students playing string instruments' },
    ],
  },
  {
    id: 'sports',
    icon: 'Trophy',
    title: 'Smart Sports Centre',
    short: 'AI-based, outdoor and indoor sports equipment.',
    description:
      'A complete sports set-up combining AI-based equipment with outdoor and indoor games to build physical and mental strength.',
    benefits: [
      { title: 'Physical endurance & team spirit', text: 'Football, cricket and athletics build stamina, collaboration and leadership.' },
      { title: 'Strategic thinking', text: 'Real-time decisions and tactical planning on the field.' },
      { title: 'Focus & motor skills', text: 'Chess, carrom, table tennis and badminton sharpen concentration and coordination.' },
    ],
    equipment: [
      { name: 'AI-based', image: eq('eq-chess') },
      { name: 'Outdoor', image: eq('eq-sports') },
      { name: 'Indoor', image: eq('eq-indoor-games') },
      { name: 'Activity Kits', image: eq('eq-sports-kit') },
    ],
    photos: [{ src: 'sports-carrom', alt: 'Students playing carrom' }],
  },
  {
    id: 'digital-classroom',
    icon: 'MonitorPlay',
    title: 'Smart Digital Classroom',
    short: 'Virtual and centralised studio classrooms.',
    description:
      'Centralised digital classrooms give access to online lectures, the best teachers, interactive platforms and collaborative tools — live or recorded.',
    benefits: [
      { title: 'Enhanced learning', text: 'Live sessions, recorded content and collaboration from anywhere.' },
      { title: 'Flexibility & accessibility', text: 'Students learn at their own pace and access resources remotely.' },
      { title: 'Mitigating teacher shortages', text: 'One studio classroom can reach many schools.' },
    ],
    equipment: [{ name: 'Virtual Classroom' }, { name: 'Centralised Studio Classroom' }],
    photos: [
      { src: 'digital-studio-classroom', alt: 'Centralised studio classroom with camera set-up' },
      { src: 'digital-virtual-classroom', alt: 'Students attending a virtual classroom session' },
    ],
  },
  {
    id: 'tab-lab',
    icon: 'Tablet',
    title: 'Tab Lab',
    short: 'Tablets preloaded with e-books, videos and offline content.',
    description:
      'Students build essential digital skills while exploring e-books, videos and offline content that broaden their knowledge.',
    benefits: [
      { title: 'Digital literacy', text: 'Familiarity with technology for future academic and professional settings.' },
      { title: 'Interactive learning', text: 'Engaging apps and multimedia make learning enjoyable.' },
      { title: 'Access to resources', text: 'E-books, videos and online tools, plus offline content.' },
    ],
    equipment: [],
    photos: [
      { src: 'tab-lab', alt: 'Tab lab classroom' },
      { src: 'tab-lab-infographic', alt: 'Tab lab set-up and features' },
    ],
  },
  {
    id: 'language-lab',
    icon: 'Languages',
    title: 'Language Lab',
    short: 'Digital lab for personalised, self-paced language learning.',
    description:
      'A complete ICT solution for language skills. Students learn at their own pace under the supervision of the language teacher — including German, Russian and French.',
    benefits: [
      { title: 'Communication skills', text: 'Better speaking, listening, reading and writing.' },
      { title: 'Grammar & vocabulary', text: 'Interactive exercises strengthen accuracy and usage.' },
    ],
    equipment: [],
    photos: [{ src: 'language-lab', alt: 'Digital language lab' }],
  },
  {
    id: 'coding-lab',
    icon: 'CodeXml',
    title: 'Coding Lab',
    short: 'Programming with Scratch, Python and Java.',
    description:
      'A modern facility that helps students develop programming skills and build apps, games and websites through hands-on learning.',
    benefits: [
      { title: 'Logical thinking', text: 'Breaking complex problems into clear, solvable steps.' },
      { title: 'Programming proficiency', text: 'Hands-on experience with languages such as Python, Java and Scratch.' },
      { title: 'Creativity & innovation', text: 'Apps, games, websites and other digital projects.' },
    ],
    equipment: [],
    photos: [
      { src: 'computer-lab', alt: 'Students in a computer coding lab' },
      { src: 'coding-tablet', alt: 'Child coding a game on a tablet' },
    ],
  },
]

/** "Program covered under Modern School" — deck slide 34. */
export const modernSchool = [
  'Tinkering & STEM', 'AR & VR Lab', 'Astronomy Lab', 'Coding Lab', 'Tab Lab', 'Language Lab',
  'Smart Digital Classroom', 'FLN / TLM Labs', 'Smart Sports Centre', 'Science Park',
]

/** In-house technology — deck slides 9, 35, 36, 37. */
export const platforms = [
  {
    id: 'arvr',
    name: 'AR & VR Content',
    kicker: 'Immersive learning library',
    text: 'NCERT-based AR and VR content that turns textbooks, cards and charts into lessons students can step into.',
    features: ['NCERT-based AR', 'NCERT-based 250+ VR videos', 'AR cards', 'AR interactive charts'],
    image: 'ar-card',
    clips: ['vr-solar', 'vr-cards', 'vr-flower', 'vr-earth', 'vr-headset'],
  },
  {
    id: 'codiokids',
    name: 'CodioKids',
    kicker: 'Block coding software',
    text: 'Coding software built for regional languages, so every child can start coding in the language they think in.',
    features: ['Hindi', 'Gujarati', 'Kannada', 'Tamil', 'Odia', 'Marathi', 'Malayalam', 'Bengali', 'Assamese', 'English'],
    image: 'codiokids',
    clips: [] as string[],
  },
  {
    id: 'app',
    name: 'Robokart App',
    kicker: 'Live on Google Play',
    text: 'Standard-wise curriculum for students, available in the app — backed by 500+ educational videos on YouTube.',
    features: ['Standard-wise curriculum', '500+ educational videos', '300+ online trainings conducted'],
    image: 'robokart-app',
    clips: [] as string[],
  },
]

/** Projects — deck slides 41–54. */
export const projects: {
  id: string; region: string; title: string; metric: string; metricLabel: string; detail: string; photos: string[]; clips?: string[]
}[] = [
  {
    id: 'up-astronomy',
    region: 'Uttar Pradesh',
    title: 'Astronomy & Social Science Labs',
    metric: 'UP',
    metricLabel: 'Basic Education, Govt. of UP',
    detail: 'Astronomy and social science labs with telescopes, planetary models, robotics and VR — set up and run with students and teachers.',
    photos: [],
    clips: ['astro-planets', 'astro-telescope', 'astro-lab', 'astro-rover', 'astro-vr', 'astro-teacher', 'astro-students'],
  },
  {
    id: 'bmc-park',
    region: 'Mumbai · BMC',
    title: 'Science Park, Wadala',
    metric: 'BMC',
    metricLabel: 'Brihanmumbai Municipal Corporation',
    detail: 'An outdoor science park where students explore motion, sound, perception and mathematics through life-size exhibits.',
    photos: [],
    clips: ['park-dna', 'park-archimedes', 'park-pipes', 'park-floor', 'park-pythagoras', 'park-motion', 'park-wide'],
  },
  {
    id: 'nmmc-atl',
    region: 'Navi Mumbai · NMMC',
    title: 'Tinkering Lab set-up',
    metric: 'NMMC',
    metricLabel: 'Navi Mumbai Municipal Corporation',
    detail: 'Tinkering labs with robotics, electronics, coding, AI, IoT and 3D pens, with hands-on training for students.',
    photos: [],
    clips: ['atl-pi', 'atl-circuit', 'atl-car', 'atl-kits', 'atl-tablet', 'atl-trainer'],
  },
  {
    id: 'gujarat',
    region: 'Gujarat',
    title: 'Training across 481 colleges',
    metric: '481',
    metricLabel: 'colleges trained',
    detail: 'Completed in 2 months with an average rating of 4.6 / 5.',
    photos: ['training-gujarat-1', 'training-gujarat-2', 'training-hall-1', 'training-session', 'training-workshop', 'training-group'],
  },
  {
    id: 'mpsp-644',
    region: 'Maharashtra · MPSP',
    title: '644 labs across Maharashtra',
    metric: '644',
    metricLabel: 'labs',
    detail: 'Labs set up across Maharashtra with MPSP, bringing hands-on robotics and STEM sessions to students.',
    photos: ['mpsp-lab-4', 'mpsp-lab-5', 'mpsp-lab-1', 'mpsp-lab-7', 'mpsp-lab-3', 'mpsp-lab-9', 'mpsp-lab-8', 'mpsp-lab-10'],
  },
  {
    id: 'mpsp-tinkering',
    region: 'Maharashtra · MPSP',
    title: 'Training for 10 Tinkering Labs',
    metric: '< 1 yr',
    metricLabel: 'to complete training',
    detail: 'Training for MPSP’s 10 Tinkering Labs, completed in under one year.',
    photos: ['mpsp-tinkering-2', 'mpsp-tinkering-3', 'mpsp-lab-2', 'mpsp-lab-6'],
  },
  {
    id: 'rayat',
    region: 'Maharashtra · Rayat',
    title: 'Rayat Tinkering Labs',
    metric: '40+',
    metricLabel: 'labs',
    detail: '40+ Tinkering Labs set up across Maharashtra.',
    photos: ['rayat-lab-1', 'rayat-lab-2', 'rayat-lab-3', 'rayat-lab-4', 'rayat-atl'],
  },
]

/** Achievements — brochure page 6 and deck slides 55–56. */
export const achievements = {
  records: [
    { metric: '962', label: 'Institutes trained', detail: 'Completed in 6 months with an average rating of 4.6 / 5' },
    { metric: '2000+', label: 'Schools', detail: 'In 45 days' },
  ],
  stories: [
    {
      id: 'shark-tank',
      kicker: 'Shark Tank India · Season 1',
      title: 'From consumer to creator',
      text: 'One of our students was featured on Shark Tank India Season 1 — a journey from consumer to creator of technology.',
      photos: ['shark-tank-then', 'shark-tank-now'],
      captions: ['Then', 'Now'],
    },
    {
      id: 'patent',
      kicker: 'Patent filed · SSA project',
      title: 'Smart Mask made during COVID-19',
      text: 'After completing training crafted by Robokart, students designed a Smart Mask during COVID-19 — and a patent was filed for it.',
      photos: ['smart-mask-students', 'patent-document'],
      captions: ['Students with their prototypes', 'Patent filing'],
    },
  ],
}

/** Training — deck slides 37–40. */
export const training = {
  students: {
    title: 'Students',
    points: [
      'Training in Robotics, STEM, AI & ML, AR & VR',
      '300+ online trainings conducted across India',
      '500+ educational videos on YouTube',
      'Standard-wise curriculum live in the app on Google Play',
    ],
    photo: 'students-circuit-pair',
    clip: 'atl-pi',
  },
  teachers: {
    title: 'Teachers',
    metric: '15,000+',
    points: [
      'Trained in Robotics, STEM, AI & ML, AR & VR',
      'Lab safety, proper equipment use and emergency procedures',
      'Integrating STEM with curriculum standards through inquiry-based activities',
      'Using technology effectively, managing labs and assessing student performance',
    ],
    photo: 'training-teacher-kit',
    clip: 'atl-trainer',
  },
}

/** Who we work with — drawn from the brochure and deck. */
export const sectors = [
  { icon: 'Landmark', title: 'State Governments', text: 'Education departments and Samagra Shiksha programmes.' },
  { icon: 'Building2', title: 'Municipal Corporations & Zilla Parishads', text: 'City and district school networks.' },
  { icon: 'School', title: 'Schools', text: 'Government and private schools, including KVS.' },
  { icon: 'Baby', title: 'Anganwadis', text: 'Foundational learning under Amrit Anganwadi.' },
  { icon: 'GraduationCap', title: 'Higher Education', text: 'IITs, NITs, private universities and engineering colleges.' },
]

/** Government clients — brochure page 7. */
export const clients = [
  { name: 'Government of Maharashtra', logo: 'clients/govt-maharashtra.webp' },
  { name: 'Government of Madhya Pradesh', logo: 'clients/govt-madhya-pradesh.webp' },
  { name: 'Government of Odisha', logo: 'clients/govt-odisha.webp' },
  { name: 'Government of Tripura', logo: 'clients/govt-tripura.webp' },
  { name: 'Government of Chhattisgarh', logo: 'clients/govt-chhattisgarh.webp' },
  { name: 'Samagra Shiksha', logo: 'clients/samagra-shiksha.webp' },
  { name: 'EdCIL India Limited', logo: 'clients/edcil.webp' },
  { name: 'KVS Public Schools', logo: 'clients/kvs.webp' },
  { name: 'SSA Maharashtra', logo: 'clients/ssa-maharashtra.webp' },
  { name: 'Zilla Parishad Raigad', logo: 'clients/zp-raigad.webp' },
  { name: 'North West Education', logo: 'clients/north-west-education.webp' },
  { name: 'TCIL', logo: 'clients/tcil.webp' },
  { name: 'Gujcost', logo: 'clients/gujcost.webp' },
  { name: 'Samagra Shiksha Delhi', logo: 'clients/samagra-shiksha-delhi.webp' },
  { name: 'Dadra & Nagar Haveli and Daman & Diu', logo: 'clients/dnh-dd.webp' },
]

export type GalleryCategory = 'Labs' | 'Students' | 'Training' | 'Milestones'
/** `src` is a photo name in /images, or — when `video` is true — a clip name in /video. */
export const gallery: { src: string; alt: string; cat: GalleryCategory; video?: boolean }[] = [
  { src: 'astro-planets', alt: 'Students exploring planetary models in an astronomy lab', cat: 'Students', video: true },
  { src: 'park-dna', alt: 'Giant DNA helix at the BMC Science Park', cat: 'Labs', video: true },
  { src: 'atl-circuit', alt: 'Building a circuit with a microcontroller', cat: 'Students', video: true },
  { src: 'vr-solar', alt: 'Solar system AR/VR content', cat: 'Labs', video: true },
  { src: 'atl-trainer', alt: 'Hands-on training in a tinkering lab', cat: 'Training', video: true },
  { src: 'astro-teacher', alt: 'Teacher-led activity in an astronomy lab', cat: 'Training', video: true },
  { src: 'lab-stem-innovator', alt: 'STEM lab with "I am an innovator" wall', cat: 'Labs' },
  { src: 'students-robotics-kit', alt: 'Students assembling a robotics kit', cat: 'Students' },
  { src: 'lab-astronomy-starry', alt: 'Astronomy lab with star ceiling', cat: 'Labs' },
  { src: 'students-vr-headsets', alt: 'Students using VR headsets', cat: 'Students' },
  { src: 'training-gujarat-1', alt: 'Teacher training session in Gujarat', cat: 'Training' },
  { src: 'mpsp-lab-4', alt: 'Students building projects in Maharashtra', cat: 'Students' },
  { src: 'lab-stem-classroom', alt: 'STEM lab classroom', cat: 'Labs' },
  { src: 'shark-tank-now', alt: 'Robokart student on Shark Tank India', cat: 'Milestones' },
  { src: 'students-geometry', alt: 'Students building geometry models', cat: 'Students' },
  { src: 'training-teachers-1', alt: 'Teachers training with laptops', cat: 'Training' },
  { src: 'lab-astronomy-blue', alt: 'Astronomy lab displays', cat: 'Labs' },
  { src: 'students-coding-pc', alt: 'Students coding a microcontroller project', cat: 'Students' },
  { src: 'music-band-pipe', alt: 'School pipe band', cat: 'Students' },
  { src: 'training-hall-2', alt: 'Large training hall session', cat: 'Training' },
  { src: 'smart-mask-students', alt: 'Students with Smart Mask prototypes', cat: 'Milestones' },
  { src: 'rayat-lab-1', alt: 'Students in a Rayat Tinkering Lab', cat: 'Students' },
  { src: 'lab-stem-room', alt: 'STEM lab with kits on workbenches', cat: 'Labs' },
  { src: 'training-teacher-solo', alt: 'Teacher working on an electronics kit', cat: 'Training' },
  { src: 'mpsp-lab-5', alt: 'Students showing their projects', cat: 'Students' },
  { src: 'computer-lab', alt: 'Computer lab', cat: 'Labs' },
  { src: 'showcase-group', alt: 'Students presenting robotics projects', cat: 'Milestones' },
  { src: 'training-teachers-2', alt: 'Teachers exploring kits during training', cat: 'Training' },
  { src: 'mpsp-lab-7', alt: 'Students building projects together', cat: 'Students' },
  { src: 'rayat-lab-2', alt: 'Students building circuits', cat: 'Students' },
]

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#solutions', label: 'Labs' },
  { href: '#platforms', label: 'Technology' },
  { href: '#work', label: 'Our Work' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
  { href: '#/demo', label: 'Demo' },
]
