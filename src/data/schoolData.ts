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
  whatsappDisplay: '0300 4600509',
  whatsappE164: '923004600509',
  admissionsEmail: 'farzoq02@gmail.com',
  facebookUrl: 'https://www.facebook.com/WinfieldSchoolSystem/',
  logoSrc: `${PUBLIC_BASE}assets/aistudio/school_logo_4518e6b9.png`,
  flyerSrc: `${PUBLIC_BASE}assets/aistudio/winsfield_school_efec072a.jpg`,
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=30%2C+10%2C+Township+Block+5%2C+Sector+A-2%2C+Lahore%2C+Pakistan',
} as const;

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
  { id: 'programs', label: 'Programs', href: '#programs' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'admissions', label: 'Admissions', href: '#admissions' },
  { id: 'life', label: 'Campus Life', href: '#life' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export interface ProgramCardItem {
  id: string;
  title: string;
  tagline: string;
  grades: string;
  image: string;
  imageAlt: string;
  inquiryClass: string;
  girlsOnly?: boolean;
}

/** Crisp 5-card row mirroring the reference layout */
export const PROGRAM_CARDS: ProgramCardItem[] = [
  {
    id: 'pre-school',
    title: 'Pre-School',
    tagline: 'Play. Explore. Grow.',
    grades: 'Playgroup – Prep',
    image: SCHOOL_IMAGES.preschoolPrimary,
    imageAlt: 'Young Pakistani children learning with alphabet blocks and books',
    inquiryClass: 'Playgroup (Pre-School)',
  },
  {
    id: 'primary',
    title: 'Primary School',
    tagline: 'Build Strong Foundations',
    grades: 'Grades 1 – 5',
    image: SCHOOL_IMAGES.library,
    imageAlt: 'Students reading attentively in the sunlit oak school library',
    inquiryClass: 'Grade 1 (Primary)',
  },
  {
    id: 'middle',
    title: 'Middle School',
    tagline: 'Discover. Think. Lead.',
    grades: 'Grades 6 – 8',
    image: SCHOOL_IMAGES.scienceLab,
    imageAlt: 'Students wearing lab coats observing a guided science experiment',
    inquiryClass: 'Grade 6 (Middle)',
  },
  {
    id: 'ninth',
    title: '9th Class',
    tagline: 'Girls-Only Senior Wing',
    grades: 'Matric Part I',
    image: SCHOOL_IMAGES.girlsMatric,
    imageAlt: 'Senior Pakistani schoolgirls studying together in a bright classroom',
    inquiryClass: '9th Class (Girls-Only)',
    girlsOnly: true,
  },
  {
    id: 'tenth',
    title: '10th Class',
    tagline: 'Girls-Only Senior Wing',
    grades: 'Matric Part II',
    image: SCHOOL_IMAGES.matricSeniorStudy,
    imageAlt: 'Focused Pakistani schoolgirls writing notes and reviewing textbooks',
    inquiryClass: '10th Class (Girls-Only)',
    girlsOnly: true,
  },
];

export interface StatsStripItem {
  id: string;
  value: string;
  label: string;
  iconName: 'Award' | 'GraduationCap' | 'ShieldCheck' | 'MapPin';
}

export const STATS_STRIP: StatsStripItem[] = [
  { id: 'years', value: '25+', label: 'Years of Excellence', iconName: 'Award' },
  { id: 'classes', value: 'PG – 10th', label: 'Complete Schooling', iconName: 'GraduationCap' },
  { id: 'girls', value: 'Girls-Only', label: '9th & 10th Classes', iconName: 'ShieldCheck' },
  { id: 'campus', value: 'Township', label: 'Lahore Campus', iconName: 'MapPin' },
];

export interface CampusLifeItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const CAMPUS_LIFE_ITEMS: CampusLifeItem[] = [
  {
    id: 'classrooms',
    title: 'Modern Classrooms',
    caption: 'Bright, orderly, and naturally lit classrooms built for attentive daily learning.',
    image: SCHOOL_IMAGES.heroInterior,
    imageAlt: 'Smiling students inside a bright sunlit classroom',
  },
  {
    id: 'science',
    title: 'Science Learning',
    caption: 'Guided laboratory observation connecting textbook theory with careful practical discovery.',
    image: SCHOOL_IMAGES.scienceLab,
    imageAlt: 'Pakistani students conducting a supervised science experiment',
  },
  {
    id: 'computer',
    title: 'Computer Education',
    caption: 'Clean modern workstation sessions building foundational digital fluency and skills.',
    image: SCHOOL_IMAGES.computerLab,
    imageAlt: 'Students focused on computer education in a modern lab',
  },
  {
    id: 'library',
    title: 'Library & Reading',
    caption: 'A serene oak reading space encouraging Urdu and English reading discipline.',
    image: SCHOOL_IMAGES.library,
    imageAlt: 'Students reading quietly in the sunlit oak school library',
  },
];

export const REQUIRED_DOCUMENTS = [
  'Birth Certificate or NADRA B-Form (copy)',
  'Father / Guardian CNIC (copy)',
  'Recent passport-size photographs',
  'Previous school report / leaving certificate (if transferring)',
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
