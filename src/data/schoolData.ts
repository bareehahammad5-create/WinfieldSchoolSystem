import heroInteriorImg from '../assets/images/hero_students_interior_1798366400860.jpg';
import girlsMatricImg from '../assets/images/girls_matric_class_1798365509297.jpg';
import matricSeniorStudyImg from '../assets/images/matric_senior_study_1798366401513.jpg';
import preschoolPrimaryImg from '../assets/images/preschool_primary_learning_1798365508953.jpg';
import scienceLabImg from '../assets/images/science_lab_learning_1798365511838.jpg';
import computerLabImg from '../assets/images/computer_lab_education_1798365508829.jpg';
import libraryImg from '../assets/images/school_library_reading_1798365510024.jpg';

const PUBLIC_BASE = import.meta.env.BASE_URL;

export const SCHOOL_INFO = {
  name: 'Winfield School System',
  shortName: 'Winfield',
  slogan: 'Within Knowledge',
  legacy: '25 Years of Excellence',
  address: '30, 10, Township Block 5, Sector A-2, Lahore, Pakistan',
  streetLine: '30, 10, Township Block 5, Sector A-2',
  cityLine: 'Lahore, Punjab, Pakistan',
  primaryPhone: '30404020166',
  secondaryPhone: '03004600509',
  facebookUrl: 'https://www.facebook.com/WinfieldSchoolSystem/',
  logoSrc: `${PUBLIC_BASE}assets/aistudio/school_logo_4518e6b9.png`,
  flyerSrc: `${PUBLIC_BASE}assets/aistudio/winsfield_school_efec072a.jpg`,
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=30%2C+10%2C+Township+Block+5%2C+Sector+A-2%2C+Lahore%2C+Pakistan',
} as const;

/**
 * All images are bundled local interior school photographs and official uploaded brand assets.
 * Static ES imports and BASE_URL ensure zero broken images on GitHub Pages subpaths.
 */
export const SCHOOL_IMAGES = {
  heroInterior: heroInteriorImg,
  girlsMatric: girlsMatricImg,
  matricSeniorStudy: matricSeniorStudyImg,
  preschoolPrimary: preschoolPrimaryImg,
  scienceLab: scienceLabImg,
  computerLab: computerLabImg,
  library: libraryImg,
  officialFlyer: `${PUBLIC_BASE}assets/aistudio/winsfield_school_efec072a.jpg`,
} as const;

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'academics', label: 'Academics', href: '#academics' },
  { id: 'facilities', label: 'Facilities', href: '#facilities' },
  { id: 'admissions', label: 'Admissions', href: '#admissions' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface HighlightItem {
  id: string;
  numericTarget?: number;
  suffix?: string;
  displayLabel: string;
  title: string;
  subtitle: string;
}

export const SCHOOL_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'excellence',
    numericTarget: 25,
    suffix: '+',
    displayLabel: '25+',
    title: 'Years of Excellence',
    subtitle: 'Trusted heritage in Township, Lahore',
  },
  {
    id: 'levels',
    displayLabel: 'PG – 10th',
    title: 'Complete Schooling',
    subtitle: 'Pre-School Specialists through Matric',
  },
  {
    id: 'girls-only',
    displayLabel: 'Girls-Only',
    title: '9th & 10th Classes',
    subtitle: 'Dedicated focused senior wing',
  },
  {
    id: 'growth',
    displayLabel: 'Holistic',
    title: 'Academic & Character',
    subtitle: 'Discipline, confidence & life skills',
  },
];

export interface AboutPillar {
  index: string;
  title: string;
  description: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Our Mission',
    description:
      'Deliver clear, disciplined education that nurtures strong academic foundations, confidence, and moral responsibility.',
  },
  {
    index: '02',
    title: 'Our Vision',
    description:
      'Remain a trusted Lahore school recognized for principled learning, thoughtful mentorship, and student readiness.',
  },
  {
    index: '03',
    title: 'Qualified Faculty',
    description:
      'Patient, attentive teachers focused on genuine conceptual understanding rather than rote memorization.',
  },
  {
    index: '04',
    title: 'Student Development',
    description:
      'Encouraging reading habits, physical activity, integrity, and respectful teamwork across every grade.',
  },
];

export interface AcademicProgram {
  id: string;
  index: string;
  title: string;
  stageLabel: string;
  girlsOnly?: boolean;
  summary: string;
  image: string;
  imageAlt: string;
  inquiryClass: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'pre-school',
    index: '01',
    title: 'Pre-School',
    stageLabel: 'Playgroup · Nursery · Prep',
    summary:
      'Activity-based early learning led by our Pre-School Specialists to build phonics, numeracy, and joyful classroom confidence.',
    image: SCHOOL_IMAGES.preschoolPrimary,
    imageAlt: 'Young Pakistani children learning with alphabet blocks, books, and their teacher in a bright classroom',
    inquiryClass: 'Playgroup (Pre-School)',
  },
  {
    id: 'primary',
    index: '02',
    title: 'Primary Education',
    stageLabel: 'Grades 1 – 5',
    summary:
      'Strong core foundations in reading, writing, mathematics, general science, Urdu, and everyday moral values.',
    image: SCHOOL_IMAGES.library,
    imageAlt: 'Pakistani school students reading books quietly at oak tables inside the library',
    inquiryClass: 'Grade 1 (Primary)',
  },
  {
    id: 'middle',
    index: '03',
    title: 'Middle School',
    stageLabel: 'Grades 6 – 8',
    summary:
      'Building analytical thinking through structured science observation, mathematics, and foundational digital skills.',
    image: SCHOOL_IMAGES.scienceLab,
    imageAlt: 'Students in white lab coats examining a microscope with their science teacher',
    inquiryClass: 'Grade 6 (Middle)',
  },
  {
    id: 'matriculation',
    index: '04',
    title: 'Matriculation',
    stageLabel: 'Secondary Pathway',
    summary:
      'Comprehensive preparation emphasizing conceptual mastery, disciplined study routines, and regular academic feedback.',
    image: SCHOOL_IMAGES.computerLab,
    imageAlt: 'Pakistani students working at modern desktop computers in a sunlit lab',
    inquiryClass: '9th Class (Girls-Only)',
  },
  {
    id: 'ninth-class',
    index: '05',
    title: '9th Class',
    stageLabel: 'Girls-Only Senior Wing',
    girlsOnly: true,
    summary:
      'A calm, dedicated girls-only environment where students build strong secondary foundations with attentive faculty care.',
    image: SCHOOL_IMAGES.girlsMatric,
    imageAlt: 'Three Pakistani schoolgirls studying open textbooks together in a bright 9th class room',
    inquiryClass: '9th Class (Girls-Only)',
  },
  {
    id: 'tenth-class',
    index: '06',
    title: '10th Class',
    stageLabel: 'Girls-Only Senior Wing',
    girlsOnly: true,
    summary:
      'Purposeful final-year Matriculation guidance for young women focused on thorough revision and future readiness.',
    image: SCHOOL_IMAGES.matricSeniorStudy,
    imageAlt: 'Focused Pakistani schoolgirls writing notes and reviewing textbooks in a bright modern classroom',
    inquiryClass: '10th Class (Girls-Only)',
  },
];

export interface FacilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'classrooms',
    index: '01',
    title: 'Modern Classrooms',
    subtitle: 'Bright · Orderly · Well-Ventilated',
    description:
      'Clean, naturally lit rooms designed for focused concentration — including activity-based Pre-School spaces and separate Girls-Only 9th & 10th classrooms.',
    image: SCHOOL_IMAGES.heroInterior,
    imageAlt: 'Modern sunlit classroom filled with smiling students in crisp navy and white uniforms',
  },
  {
    id: 'science',
    index: '02',
    title: 'Science Learning',
    subtitle: 'Observation · Guided Practicals',
    description:
      'Supervised laboratory sessions helping students connect textbook concepts to careful, hands-on scientific observation and safe inquiry.',
    image: SCHOOL_IMAGES.scienceLab,
    imageAlt: 'Students wearing lab coats conducting a supervised science experiment',
  },
  {
    id: 'computer',
    index: '03',
    title: 'Computer Education',
    subtitle: 'Digital Literacy · Practical Skills',
    description:
      'Organized computer workstations preparing learners with essential digital fluency, responsible technology use, and foundational productivity habits.',
    image: SCHOOL_IMAGES.computerLab,
    imageAlt: 'Pakistani students focused on computer education in a bright workstation lab',
  },
  {
    id: 'library',
    index: '04',
    title: 'Library & Reading',
    subtitle: 'Quiet Study · Reading Culture',
    description:
      'A serene oak reading space stocked with Urdu and English titles that encourage independent curiosity and lifelong reading discipline.',
    image: SCHOOL_IMAGES.library,
    imageAlt: 'Sunlit school library with oak bookshelves and students reading at tables',
  },
];

export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: '01',
    title: 'Submit an Inquiry',
    description: 'Share your child’s class level using the form or call our admissions desk.',
  },
  {
    step: '02',
    title: 'Campus Visit',
    description: 'Meet our team in Township Block 5 to tour classrooms and discuss expectations.',
  },
  {
    step: '03',
    title: 'Readiness Check',
    description: 'A gentle age-appropriate assessment ensures comfortable grade placement.',
  },
  {
    step: '04',
    title: 'Enrollment',
    description: 'Submit required documents to finalize admission and receive the start guide.',
  },
];

export const REQUIRED_DOCUMENTS = [
  'Birth Certificate or NADRA B-Form (copy)',
  'Father / Guardian CNIC (copy)',
  'Recent passport-size photographs of the student',
  'Previous school leaving certificate & progress report (if applicable)',
];

export const AVAILABLE_CLASSES = [
  'Playgroup (Pre-School)',
  'Nursery (Pre-School)',
  'Prep (Pre-School)',
  'Grade 1 (Primary)',
  'Grade 2 (Primary)',
  'Grade 3 (Primary)',
  'Grade 4 (Primary)',
  'Grade 5 (Primary)',
  'Grade 6 (Middle)',
  'Grade 7 (Middle)',
  'Grade 8 (Middle)',
  '9th Class (Girls-Only)',
  '10th Class (Girls-Only)',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const ADMISSION_FAQS: FaqItem[] = [
  {
    question: 'Are 9th and 10th classes strictly for girls?',
    answer:
      'Yes. Both 9th and 10th classes are dedicated exclusively to girls in a calm, respectful, and focused environment.',
  },
  {
    question: 'How do I confirm fee details and timings?',
    answer:
      'Please visit our campus at 30, 10, Township Block 5, Sector A-2, Lahore, or call 30404020166 (alternate line: 03004600509) for current details.',
  },
  {
    question: 'Does submitting this form confirm admission?',
    answer:
      'No. The form validates and saves a ready-to-share inquiry slip locally in your browser. Please call or visit the campus to complete official registration.',
  },
];
