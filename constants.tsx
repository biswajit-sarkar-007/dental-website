
import { NavItem, Service, Testimonial, Stat } from './types';

export const CLINIC_INFO = {
  name: "AURUM DENTAL STUDIO",
  tagline: "Precision in Every Smile. Excellence in Every Care.",
  address: "Plot No. 1205, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
  landmark: "Opposite Neeru's Emporio",
  phone: "+91 40 6789 1234",
  whatsapp: "+91 91234 56789",
  email: "hello@aurumdental.in",
  timing: {
    weekdays: "09:30 AM - 08:30 PM",
    weekend: "10:00 AM - 04:00 PM (Sunday by Appt only)"
  },
  emergency: "24/7 Dental Emergency Helpline: +91 99000 11222",
  doctor: {
    name: "Dr. Karthik Reddy",
    title: "MDS - Conservative Dentistry & Endodontics",
    exp: "15+ Years",
    bio: "Dr. Karthik Reddy is a renowned specialist in microscopic endodontics and cosmetic dentistry. He is committed to preserving natural teeth through advanced clinical techniques and minimally invasive procedures."
  }
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export const SERVICES: Service[] = [
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Gold-standard tooth replacement with Swiss-engineered technology.',
    icon: '🦷',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'veneers',
    title: 'Smile Makeover',
    description: 'Custom porcelain veneers for a Hollywood-standard aesthetic.',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1594539829551-456993184619?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Instant 8-shade brighter smile with cold-light technology.',
    icon: '💡',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'invisalign',
    title: 'Invisible Braces',
    description: 'Straighten your teeth discreetly with world-leading clear aligners.',
    icon: '💠',
    image: 'https://images.unsplash.com/photo-1513412539913-bc7ae2441991?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'rct',
    title: 'Painless RCT',
    description: 'Microscope-assisted root canal treatments in a single visit.',
    icon: '🔬',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'kids',
    title: 'Pediatric Care',
    description: 'Gentle and fun dental experiences for your little ones.',
    icon: '🧸',
    image: 'https://images.unsplash.com/photo-1461354464878-ad92f492a5a0?auto=format&fit=crop&q=80&w=800',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: '1', author: 'Sravani Rao', role: 'UX Designer', content: 'The painless root canal was actually painless! Best clinic in Jubilee Hills.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=aditi' },
  { id: '2', author: 'Mahesh Babu', role: 'Business Owner', content: 'Invisalign results are amazing. The team is professional and highly skilled.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=vikram' },
  { id: '3', author: 'Priyanka Verma', role: 'Entrepreneur', content: 'My smile makeover has given me a huge confidence boost. Thank you Aurum!', rating: 5, avatar: 'https://i.pravatar.cc/150?u=sneha' },
  { id: '4', author: 'Karan Singh', role: 'Software Engineer', content: 'Superb sterilization standards. Felt very safe during the entire procedure.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=rohan' },
  { id: '5', author: 'Lakshmi Prasad', role: 'Artist', content: 'The AI consultation feature helped me understand my treatment before visiting.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=meera' },
  { id: '6', author: 'Nikhil Reddy', role: 'Pilot', content: 'Fast, efficient, and very premium vibe. Highly recommended for busy professionals.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=arjun' },
];

export const FAQS = [
  { q: "Is the first consultation free?", a: "We offer a complimentary digital smile analysis for all new patients." },
  { q: "Do you offer EMIs for treatments?", a: "Yes, we provide 0% interest EMI options for Braces, Invisalign, and Implants." },
  { q: "How long does a Root Canal take?", a: "Our advanced microscopic RCT usually takes 45-60 minutes in a single sitting." },
  { q: "Is parking available at the clinic?", a: "Yes, we have dedicated valet parking for all our patients." },
  { q: "Do you accept dental insurance?", a: "We support major corporate insurances and provide detailed documentation for claims." },
  { q: "What are your sterilization protocols?", a: "We follow Class-B Autoclave sterilization and 7-layer hygiene protocols." }
];

export const STATS: Stat[] = [
  { label: 'Smiles Transformed', value: '5,000+' },
  { label: 'Years of Excellence', value: '15+' },
  { label: 'Specialist Doctors', value: '08' },
  { label: 'Patient Satisfaction', value: '99%' },
];
