import winfieldExhibitionImg from '../assets/images/winfield_exhibition_enhanced_1798372074945.jpg';
import winfieldSportsGroundImg from '../assets/images/winfield_sports_ground_enhanced_1798372077277.jpg';
import winfieldStudyTripImg from '../assets/images/winfield_study_trip_enhanced_1798372076868.jpg';
import winfieldSpeechEventImg from '../assets/images/winfield_speech_event_enhanced_1798372077403.jpg';
import winfieldSportsGalaImg from '../assets/images/winfield_sports_gala_enhanced_1798372077223.jpg';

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
  heroMain: winfieldStudyTripImg,
  speechEvent: winfieldSpeechEventImg,
  exhibition: winfieldExhibitionImg,
  sportsGala: winfieldSportsGalaImg,
  sportsGround: winfieldSportsGroundImg,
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

/** Crisp 5-card row powered entirely by enhanced real Winfield photography */
export const PROGRAM_CARDS: ProgramCardItem[] = [
  {
    id: 'pre-school',
    title: 'Pre-School',
    tagline: 'Play. Explore. Grow.',
    grades: 'Playgroup – Prep',
    image: SCHOOL_IMAGES.exhibition,
    imageAlt: 'Winfield students showcasing their dinosaur science project exhibition',
    inquiryClass: 'Playgroup (Pre-School)',
  },
  {
    id: 'primary',
    title: 'Primary School',
    tagline: 'Confidence & Expression',
    grades: 'Grades 1 – 5',
    image: SCHOOL_IMAGES.speechEvent,
    imageAlt: 'Winfield boys in navy tracksuits speaking into a microphone at a school event',
    inquiryClass: 'Grade 1 (Primary)',
  },
  {
    id: 'middle',
    title: 'Middle School',
    tagline: 'Teamwork. Energy. Growth.',
    grades: 'Grades 6 – 8',
    image: SCHOOL_IMAGES.sportsGala,
    imageAlt: 'Winfield School teachers and students holding the Sports Gala 23 banner with balloons',
    inquiryClass: 'Grade 6 (Middle)',
  },
  {
    id: 'ninth',
    title: '9th Class',
    tagline: 'Girls-Only Senior Wing',
    grades: 'Matric Part I',
    image: SCHOOL_IMAGES.sportsGround,
    imageAlt: 'Winfield students and teachers gathered on the sunny school ground',
    inquiryClass: '9th Class (Girls-Only)',
    girlsOnly: true,
  },
  {
    id: 'tenth',
    title: '10th Class',
    tagline: 'Girls-Only Senior Wing',
    grades: 'Matric Part II',
    image: SCHOOL_IMAGES.heroMain,
    imageAlt: 'Winfield School System students on an educational study trip in Lahore',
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
    id: 'study-trip',
    title: 'Educational Study Trips',
    caption: 'Memorable Winfield student group visit exploring Lahore’s historic heritage together.',
    image: SCHOOL_IMAGES.heroMain,
    imageAlt: 'Winfield students group photograph at a historic Lahore monument',
  },
  {
    id: 'sports-gala',
    title: 'Annual Sports Gala',
    caption: 'Teachers and students celebrating sportsmanship, teamwork, and school spirit.',
    image: SCHOOL_IMAGES.sportsGala,
    imageAlt: 'Winfield School Sports Gala 23 banner with faculty and students',
  },
  {
    id: 'exhibitions',
    title: 'Creative Exhibitions',
    caption: 'Hands-on classroom projects bringing curiosity and discovery to life.',
    image: SCHOOL_IMAGES.exhibition,
    imageAlt: 'Winfield students displaying dinosaur science models',
  },
  {
    id: 'student-voice',
    title: 'Events & Public Speaking',
    caption: 'Helping young learners build stage confidence, clarity, and leadership.',
    image: SCHOOL_IMAGES.speechEvent,
    imageAlt: 'Winfield boys presenting with a microphone in front of the school banner',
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
