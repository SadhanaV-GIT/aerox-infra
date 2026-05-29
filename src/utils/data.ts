export type PropertyType = 'Villa' | 'Apartment' | 'Penthouse' | 'Office';

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  status: 'Ongoing' | 'Completed';
  price: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Listings', href: '/listings' },
  { label: 'Services', href: '/services' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const featuredProjects: ProjectItem[] = [
  {
    id: 'mira-terrace',
    title: 'Mira Terrace Residence',
    location: 'Bengaluru, India',
    description: 'Elegant waterfront villas with panoramic glass facades and private gardens.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    status: 'Ongoing',
    price: '₹ 4.2 Cr',
  },
  {
    id: 'azure-heights',
    title: 'Azure Heights Tower',
    location: 'Mumbai, India',
    description: 'A luxury lifestyle tower designed for curated city living and private amenities.',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    status: 'Completed',
    price: '₹ 3.8 Cr',
  },
  {
    id: 'opal-gardens',
    title: 'Opal Gardens Estate',
    location: 'Pune, India',
    description: 'An exclusive community of designer homes with resort-style wellness spaces.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    status: 'Ongoing',
    price: '₹ 2.9 Cr',
  },
];

export const stats = [
  { value: '128+', label: 'Signature projects' },
  { value: '95%', label: 'Customer satisfaction' },
  { value: '42', label: 'Awards & accolades' },
  { value: '24/7', label: 'Dedicated support' },
];

export const testimonials: TestimonialItem[] = [
  {
    id: '1',
    name: 'Aditya Sharma',
    role: 'Founder, BlueStone Infra',
    quote: 'BlueStone Infra redefines luxury with responsible design, immersive experiences, and timeless value.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '2',
    name: 'Neha Kapoor',
    role: 'Executive Director',
    quote: 'Every residence is crafted to feel like a private sanctuary with hotel-grade finishes and thoughtful detail.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '3',
    name: 'Rohan Mehta',
    role: 'Client, Premium Villa Owner',
    quote: 'The service and final quality were exceptional; the process was seamless from discovery to handover.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
];

export const faqItems: FaqItem[] = [
  {
    question: 'What makes BlueStone Infra a luxury developer?',
    answer: 'We blend premium materials, architectural innovation, and personalized service to deliver timeless spaces with strong investment value.',
  },
  {
    question: 'Can I customize the design of my apartment?',
    answer: 'Yes. Our design consultants work with buyers to tailor finishes, layouts, and premium amenities within curated design palettes.',
  },
  {
    question: 'Do you offer financing support?',
    answer: 'We provide EMI guidance, partner with top banks, and offer transparent payment milestones to make luxury ownership accessible.',
  },
];

export const serviceItems: ServiceItem[] = [
  {
    title: 'Premium Residential Design',
    description: 'Curated residences with designer interiors, smart home systems, and wellness amenities.',
    icon: '🏛️',
  },
  {
    title: 'Luxury Commercial Spaces',
    description: 'Office and retail spaces crafted to elevate brand experiences in premium locations.',
    icon: '🏢',
  },
  {
    title: 'Property Consulting',
    description: 'Investment research, site analysis, and lifecycle planning for long-term value.',
    icon: '📈',
  },
];

export const propertyFilters = {
  budgets: ['₹50L - ₹1Cr', '₹1Cr - ₹2Cr', '₹2Cr - ₹5Cr', '₹5Cr+'],
  locations: ['Bengaluru', 'Mumbai', 'Pune', 'Hyderabad'],
  types: ['Villa', 'Apartment', 'Penthouse', 'Office'],
  bhk: ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'],
};

export const propertyCards = [
  {
    id: 'p1',
    title: 'Skyline Penthouse',
    location: 'Mumbai',
    type: 'Penthouse',
    bhk: '4 BHK',
    budget: '₹ 7.6 Cr',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p2',
    title: 'Riverfront Villa',
    location: 'Pune',
    type: 'Villa',
    bhk: '3 BHK',
    budget: '₹ 3.9 Cr',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p3',
    title: 'Executive Apartment',
    location: 'Bengaluru',
    type: 'Apartment',
    bhk: '2 BHK',
    budget: '₹ 1.8 Cr',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
];
