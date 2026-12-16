export type PageId = 'home' | 'programs' | 'fees' | 'about' | 'admissions';

export type ProgramLevel = 'Matric' | 'Inter';

export interface SyllabusTerm {
  term: string;
  courses: string[];
}

export interface AcademyProgram {
  id: string;
  code: string;
  title: string;
  level: ProgramLevel;
  credential: string;
  duration: string;
  format: 'Morning Shift' | 'Evening Shift' | 'Morning & Evening';
  cohortSize: number;
  monthlyFee: number;
  annualFee: number;
  admissionFee: number;
  nextIntake: string;
  facultyLead: string;
  summary: string;
  outcomes: string;
  prerequisites: string;
  syllabus: SyllabusTerm[];
}

export interface ScholarshipTier {
  id: string;
  label: string;
  discountRate: number;
  criteria: string;
}

export interface AncillaryFee {
  item: string;
  amount: string;
  frequency: string;
  notes: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  role: string;
  department: string;
  tenureSince: string;
  credentials: string;
  bio: string;
  initials: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  classYear: string;
  programTitle: string;
  currentRole: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const ACADEMY_CONTACT = {
  name: 'Northbridge Academy',
  address: 'Main Baghbanpura Bazaar, near Shalimar Link Road, Lahore, Pakistan',
  shortAddress: 'Baghbanpura Bazaar, Lahore',
  phone: '+92 (42) 3685-0194',
  mobile: '+92 300 4128950',
  email: 'admissions@northbridgeacademy.pk',
  hours: 'Monday – Saturday, 08:00 AM – 07:30 PM PKT',
  board: 'BISE Lahore (Board of Intermediate & Secondary Education)',
} as const;

export const PROGRAMS: AcademyProgram[] = [
  {
    id: 'matric-science',
    code: 'MAT-SCI',
    title: 'Matric Science Group',
    level: 'Matric',
    credential: 'SSC (9th and 10th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 28,
    monthlyFee: 3500,
    annualFee: 42000,
    admissionFee: 2000,
    nextIntake: 'April & August 2026',
    facultyLead: 'Prof. Muhammad Tariq',
    summary:
      'Complete BISE Lahore 9th and 10th board preparation in Physics, Chemistry, Mathematics, and Biology or Computer Science with weekly chapter tests.',
    outcomes:
      'Prepares students for top A+ board grades and strong entry into FSc Pre-Medical, Pre-Engineering, and ICS.',
    prerequisites: 'Class 8 pass certificate and baseline mathematics & English assessment.',
    syllabus: [
      {
        term: '9th Class (Part I)',
        courses: [
          'Mathematics (Algebra, Matrices & Geometry)',
          'Physics (Kinematics, Dynamics & Thermal Physics)',
          'Chemistry (Atomic Structure & Chemical Bonding)',
          'Biology or Computer Science (Elective Choice)',
          'English, Urdu, Islamiat & Tarjuma-tul-Quran',
        ],
      },
      {
        term: '10th Class (Part II)',
        courses: [
          'Mathematics (Quadratic Equations & Trigonometry)',
          'Physics (Waves, Optics & Electromagnetism)',
          'Chemistry (Acids, Bases, Organic & Analytical)',
          'Biology or Computer Science (C Programming)',
          'English, Urdu, Pakistan Studies & Practical Labs',
        ],
      },
    ],
  },
  {
    id: 'matric-arts',
    code: 'MAT-ART',
    title: 'Matric Arts Group',
    level: 'Matric',
    credential: 'SSC Humanities (9th and 10th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 25,
    monthlyFee: 3000,
    annualFee: 36000,
    admissionFee: 2000,
    nextIntake: 'April & August 2026',
    facultyLead: 'Prof. Ayesha Siddiqui',
    summary:
      'Structured BISE Lahore humanities coaching covering General Mathematics, General Science, Civics, Education, and language mastery with past-paper practice.',
    outcomes:
      'Strong board scores preparing students smoothly for FA and commerce or humanities tracks.',
    prerequisites: 'Class 8 pass certificate from a recognized school.',
    syllabus: [
      {
        term: '9th Class (Part I)',
        courses: [
          'General Mathematics & Everyday Arithmetic',
          'General Science (Foundations of Life & Matter)',
          'Civics / Islamic Studies Elective / Home Economics',
          'English, Urdu & Compulsory Islamiat',
        ],
      },
      {
        term: '10th Class (Part II)',
        courses: [
          'General Mathematics (Financial & Geometric Units)',
          'General Science (Energy, Environment & Health)',
          'Education / Civics Part II & Board Essay Writing',
          'English, Urdu & Pakistan Studies',
        ],
      },
    ],
  },
  {
    id: 'inter-pre-medical',
    code: 'INT-MED',
    title: 'Inter FSc Pre-Medical',
    level: 'Inter',
    credential: 'HSSC (11th and 12th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 30,
    monthlyFee: 4800,
    annualFee: 57600,
    admissionFee: 2500,
    nextIntake: 'August 2026',
    facultyLead: 'Prof. Dr. Nadia Imran',
    summary:
      'Intensive FSc Pre-Medical instruction in Biology, Chemistry, and Physics tailored for BISE Lahore distinctions and MDCAT medical college readiness.',
    outcomes:
      'High board percentages and conceptual readiness for MDCAT, MBBS, BDS, Pharm-D, and allied health admissions.',
    prerequisites: 'Matric Science (with Biology) minimum 60% marks.',
    syllabus: [
      {
        term: '1st Year (Part I)',
        courses: [
          'Biology I (Cell Biology, Biodiversity & Bioenergetics)',
          'Chemistry I (Stoichiometry, Equilibria & Electrochemistry)',
          'Physics I (Vectors, Mechanics, Waves & Optics)',
          'English, Urdu & Islamic Education',
        ],
      },
      {
        term: '2nd Year (Part II)',
        courses: [
          'Biology II (Genetics, Homeostasis, Evolution & Ecology)',
          'Chemistry II (Organic Reactions, Biomolecules & Periodic Trends)',
          'Physics II (Electrostatics, Magnetism & Modern Physics)',
          'English, Urdu, Pakistan Studies & Practical Coaching',
        ],
      },
    ],
  },
  {
    id: 'inter-pre-engineering',
    code: 'INT-ENG',
    title: 'Inter FSc Pre-Engineering',
    level: 'Inter',
    credential: 'HSSC (11th and 12th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 30,
    monthlyFee: 4800,
    annualFee: 57600,
    admissionFee: 2500,
    nextIntake: 'August 2026',
    facultyLead: 'Prof. Bilal Ahmed',
    summary:
      'Focused Mathematics, Physics, and Chemistry coaching designed for top BISE Lahore board marks alongside ECAT and NUST engineering entry concepts.',
    outcomes:
      'Prepares students for UET Lahore, NUST, GIKI, and leading engineering university entrance tests.',
    prerequisites: 'Matric Science minimum 60% marks.',
    syllabus: [
      {
        term: '1st Year (Part I)',
        courses: [
          'Mathematics I (Trigonometry, Sequences, Matrices & Binomial)',
          'Physics I (Mechanics, Fluid Dynamics & Thermodynamics)',
          'Chemistry I (Atomic Structure, Gases & Reaction Kinetics)',
          'English, Urdu & Islamic Education',
        ],
      },
      {
        term: '2nd Year (Part II)',
        courses: [
          'Mathematics II (Calculus, Limits, Conic Sections & Vectors)',
          'Physics II (Current Electricity, Induction & Nuclear Physics)',
          'Chemistry II (Inorganic Elements & Organic Synthesis)',
          'English, Urdu, Pakistan Studies & Numericals Drills',
        ],
      },
    ],
  },
  {
    id: 'inter-ics',
    code: 'INT-ICS',
    title: 'Inter ICS',
    level: 'Inter',
    credential: 'HSSC (11th and 12th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 28,
    monthlyFee: 4500,
    annualFee: 54000,
    admissionFee: 2500,
    nextIntake: 'August 2026',
    facultyLead: 'Prof. Usman Farooq',
    summary:
      'Intermediate in Computer Science combining Computer Science, Mathematics, and Physics or Statistics with hands-on C programming and database practice.',
    outcomes:
      'Direct pathway into BS Computer Science, Software Engineering, Data Science, and IT degree programs.',
    prerequisites: 'Matric Science or Matric with Mathematics (minimum 55% marks).',
    syllabus: [
      {
        term: '1st Year (Part I)',
        courses: [
          'Computer Science I (Hardware, Networks & Architecture)',
          'Mathematics I (Functions, Matrices & Trigonometry)',
          'Physics I or Statistics I (Elective Group)',
          'English, Urdu & Islamic Education',
        ],
      },
      {
        term: '2nd Year (Part II)',
        courses: [
          'Computer Science II (MS Access Databases & C Language)',
          'Mathematics II (Calculus, Differentiation & Integration)',
          'Physics II or Statistics II (Elective Group)',
          'English, Urdu, Pakistan Studies & Coding Lab',
        ],
      },
    ],
  },
  {
    id: 'inter-fa',
    code: 'INT-FA',
    title: 'Inter FA',
    level: 'Inter',
    credential: 'HSSC Humanities (11th and 12th), BISE Lahore',
    duration: '2 years, Part I and Part II',
    format: 'Morning & Evening',
    cohortSize: 25,
    monthlyFee: 3600,
    annualFee: 43200,
    admissionFee: 2000,
    nextIntake: 'August 2026',
    facultyLead: 'Prof. Ayesha Siddiqui',
    summary:
      'Comprehensive Intermediate Arts coaching in Economics, Civics, Education, Islamic Studies Elective, and English literature with structured weekly testing.',
    outcomes:
      'Equips students for BA/BS Honors, LLB, Journalism, Education, and competitive civil service tracks.',
    prerequisites: 'Matric Science or Matric Arts pass certificate.',
    syllabus: [
      {
        term: '1st Year (Part I)',
        courses: [
          'Civics I / Political Foundations',
          'Economics I / Education I',
          'Islamic Studies Elective / Urdu Literature',
          'English, Urdu & Compulsory Islamiat',
        ],
      },
      {
        term: '2nd Year (Part II)',
        courses: [
          'Civics II (Constitutional History of Pakistan)',
          'Economics II / Education II',
          'Islamic Studies Elective / Psychology Option',
          'English, Urdu & Pakistan Studies',
        ],
      },
    ],
  },
];

export const SCHOLARSHIP_TIERS: ScholarshipTier[] = [
  {
    id: 'standard',
    label: 'Standard Fee (No Concession)',
    discountRate: 0,
    criteria: 'Regular published monthly tuition rate.',
  },
  {
    id: 'merit-25',
    label: 'Board Merit Concession (25% Off)',
    discountRate: 0.25,
    criteria: 'For students scoring 85%+ in Class 8 or Matric board exams.',
  },
  {
    id: 'sibling-50',
    label: 'Position Holder / Sibling Aid (50% Off)',
    discountRate: 0.5,
    criteria: 'For 90%+ board scorers, orphans, or deserving sibling enrollments.',
  },
  {
    id: 'full-need-75',
    label: 'Baghbanpura Merit Trust Grant (75% Off)',
    discountRate: 0.75,
    criteria: 'Need-cum-merit scholarship approved by the Principal.',
  },
];

export const ANCILLARY_FEES: AncillaryFee[] = [
  {
    item: 'Registration & Admission Processing',
    amount: 'Rs. 2,000 – 2,500',
    frequency: 'One-Time (At Admission)',
    notes: 'Covers student ID card, syllabus planner, and batch placement.',
  },
  {
    item: 'Weekly Test & Board Series Notes',
    amount: 'Rs. 400',
    frequency: 'Per Month',
    notes: 'Includes printed chapter tests, marking sheets, and model papers.',
  },
  {
    item: 'Full-Course Pre-Board Grand Test Series',
    amount: 'Rs. 1,500',
    frequency: 'Annual (Feb–Mar)',
    notes: 'Two complete BISE Lahore pattern mock examinations with checking.',
  },
];

export const FACULTY_MEMBERS: FacultyMember[] = [
  {
    id: 'tariq',
    name: 'Prof. Muhammad Tariq',
    role: 'Principal & Head of Matric Science',
    department: 'Mathematics & Physics',
    tenureSince: '2011',
    credentials: 'M.Phil. Physics, University of the Punjab, Lahore',
    bio: 'Leads Matric Science batches and weekly numerical problem clinics with 15 years of BISE Lahore board coaching experience.',
    initials: 'MT',
  },
  {
    id: 'nadia',
    name: 'Prof. Dr. Nadia Imran',
    role: 'Senior Lecturer, FSc Pre-Medical',
    department: 'Biology & Chemistry',
    tenureSince: '2015',
    credentials: 'M.Phil. Zoology, GC University Lahore',
    bio: 'Supervises FSc Pre-Medical Part I & II biology labs, diagram mastery sessions, and MDCAT conceptual preparation.',
    initials: 'NI',
  },
  {
    id: 'bilal',
    name: 'Prof. Bilal Ahmed',
    role: 'Head of FSc Pre-Engineering',
    department: 'Mathematics',
    tenureSince: '2016',
    credentials: 'M.Sc. Applied Mathematics, UET Lahore',
    bio: 'Teaches FSc Calculus, Trigonometry, and Vectors with daily board past-paper drills and step-by-step marking guidance.',
    initials: 'BA',
  },
  {
    id: 'usman',
    name: 'Prof. Usman Farooq',
    role: 'Coordinator, ICS and Computer Labs',
    department: 'Computer Science',
    tenureSince: '2018',
    credentials: 'MS Computer Science, FAST-NUCES Lahore',
    bio: 'Instructs ICS C-language programming, database normalization, and practical computer exams for Inter students.',
    initials: 'UF',
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2011',
    title: 'Established in Baghbanpura Bazaar',
    description:
      'Opened our first two coaching classrooms near Shalimar Link Road for local Matric Science and Arts students.',
  },
  {
    year: '2015',
    title: 'Launch of FSc Pre-Medical & Pre-Engineering',
    description:
      'Expanded to full Intermediate Part I & Part II morning and evening batches aligned with BISE Lahore.',
  },
  {
    year: '2019',
    title: 'ICS Computer Lab & Weekly Test System',
    description:
      'Introduced dedicated C programming workstations and Saturday parent-progress scorecards.',
  },
  {
    year: '2026',
    title: 'Online Admissions & Merit Scholarships',
    description:
      'Added digital seat booking and expanded need-cum-merit fee concessions for Baghbanpura families.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Weekly Saturday tests and past-paper checking helped me score 1042/1100 in Matric Science and enter FSc Pre-Medical with confidence.',
    name: 'Hira Fatima',
    classYear: 'Matric Science Batch',
    programTitle: 'Matric Science Group',
    currentRole: 'FSc Pre-Medical Scholar, Lahore',
  },
  {
    id: 't2',
    quote:
      'In ICS, Sir Usman explained every C program line by line on the board before lab practice. My board practicals went smoothly.',
    name: 'Hamza Raza',
    classYear: 'ICS Part II',
    programTitle: 'Inter ICS',
    currentRole: 'BSCS Student, UET Lahore',
  },
];

export const ADMISSIONS_FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Which classes and programs does Northbridge Academy offer?',
    answer:
      'We focus exclusively on Matric (Science Group & Arts Group) and Intermediate (FSc Pre-Medical, FSc Pre-Engineering, ICS, and FA) under the BISE Lahore curriculum.',
  },
  {
    id: 'faq2',
    question: 'Where is the academy campus located in Lahore?',
    answer:
      'Our campus is located right in Baghbanpura Bazaar, near Shalimar Link Road, Lahore. It is easily reachable from GT Road and Orange Line stations.',
  },
  {
    id: 'faq3',
    question: 'Are both Morning and Evening shifts available?',
    answer:
      'Yes. We run Morning shifts for regular private/academy students and Evening coaching shifts (3:30 PM – 7:30 PM) for school and college students.',
  },
  {
    id: 'faq4',
    question: 'How do merit scholarships and sibling discounts work?',
    answer:
      'Students scoring 85%+ receive a 25% monthly fee concession, while 90%+ board position holders or sibling admissions qualify for up to 50%–75% fee reduction.',
  },
];
