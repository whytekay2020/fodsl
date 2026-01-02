
import { 
  Users, 
  Activity, 
  BookOpen, 
  Calendar, 
  Heart, 
  Stethoscope, 
  GraduationCap,
  Megaphone
} from 'lucide-react';
import React from 'react';
import { ImpactStat, ServiceItem, TeamMember, GalleryItem, SuccessStory, FaqItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Diabetes Info', path: '/info' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Get Involved', path: '/get-involved' },
  { name: 'Contact', path: '/contact' },
];

export const IMPACT_STATS: ImpactStat[] = [
  { 
    icon: 'Users', 
    label: 'People Supported', 
    value: '5,000+', 
    description: 'Individuals reached through our community support networks.' 
  },
  { 
    icon: 'Stethoscope', 
    label: 'Diabetes Tests', 
    value: '12,000+', 
    description: 'Free screenings conducted across Sierra Leone since 2013.' 
  },
  { 
    icon: 'BookOpen', 
    label: 'Workshops', 
    value: '150+', 
    description: 'Educational seminars held for schools and community centers.' 
  },
  { 
    icon: 'Heart', 
    label: 'Lives Impacted', 
    value: 'Daily', 
    description: 'Continuous care and medication support for those in need.' 
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Dr. Fatmata Kamara",
    role: "Founder & Executive Director",
    bio: "With over 20 years in public health, Dr. Kamara founded FoDSL to bridge the gap in diabetes care in Freetown.",
    imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    name: "Mohamed Bangura",
    role: "Program Manager",
    bio: "Mohamed leads our outreach efforts, ensuring testing clinics reach the most remote communities.",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&h=500&auto=format&fit=crop"
  },
  {
    name: "Sia Koroma",
    role: "Lead Educator",
    bio: "A certified nutritionist focused on traditional Sierra Leonean diets and blood sugar management.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&h=500&auto=format&fit=crop"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "awareness",
    title: "Awareness & Education",
    icon: "Megaphone",
    description: "Spreading knowledge about diabetes prevention and management through radio and local meetings.",
    longDescription: "Our awareness campaigns are the cornerstone of FoDSL. We use culturally relevant communication to demystify diabetes, moving past stigma and towards healthy management."
  },
  {
    id: "testing",
    title: "Testing & Support",
    icon: "Stethoscope",
    description: "Regular screening clinics offering free glucose testing and basic medical consultation.",
    longDescription: "Early detection saves lives. FoDSL provides mobile testing units that travel to rural markets, places of worship, and community centers across the country."
  },
  {
    id: "workshops",
    title: "Community Workshops",
    icon: "GraduationCap",
    description: "Hands-on training for patients, families, and healthcare workers on diabetes care.",
    longDescription: "Education is empowerment. Our workshops cover insulin administration, dietary planning using local produce, and recognizing emergency warning signs."
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "1",
    name: "Aminata",
    quote: "FoDSL found my diabetes during a market screening. Today, I am healthy and can run my business again.",
    imageUrl: "https://images.unsplash.com/photo-1509059852496-f382280fb4ba?q=80&w=800&auto=format"
  },
  {
    id: "2",
    name: "Pa Saidu",
    quote: "I thought it was a curse. FoDSL taught me it was just a disease I could manage with the right food.",
    imageUrl: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format"
  }
];

export const HERO_SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1600&auto=format",
    title: "Recognize the Signs",
    subtitle: "Frequent thirst, weight loss, and fatigue are early warning signs of diabetes.",
    accent: "Prevention Starts with Awareness"
  },
  {
    url: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1600&auto=format",
    title: "Testing Saves Lives",
    subtitle: "Visit our mobile clinics for free blood glucose screenings in your community.",
    accent: "Early Detection is Key"
  },
  {
    url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1600&auto=format",
    title: "Healthy Living",
    subtitle: "Manage diabetes through proper nutrition with local Sierra Leonean greens and exercise.",
    accent: "Eat Well, Live Better"
  }
];

export const GALLERY: GalleryItem[] = [
  // DIAGRAMS & EDUCATION (Replacing generic placeholders)
  { 
    url: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=800&auto=format", 
    type: 'image',
    category: "Education", 
    caption: "DIAGRAM: Common Symptoms - Frequent urination, thirst, weight loss, and blurry vision." 
  },
  { 
    url: "https://images.unsplash.com/photo-1511174511135-2419ec68541a?q=80&w=800&auto=format", 
    type: 'image',
    category: "Education", 
    caption: "PREVENTION: A balanced diet, low sugar, and daily physical activity are vital." 
  },
  { 
    url: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?q=80&w=800&auto=format", 
    type: 'image',
    category: "Education", 
    caption: "SYMPTOMS GUIDE: Understanding how diabetes affects the whole body." 
  },
  
  // OUTREACH & REAL ACTIVITIES (Replacing generic placeholders)
  { 
    url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format", 
    type: 'image',
    category: "Testing", 
    caption: "REAL CARE: A healthcare worker conducting a finger-prick blood glucose test." 
  },
  { 
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format", 
    type: 'image',
    category: "Events", 
    caption: "COMMUNITY: A management seminar educating the public on long-term care." 
  },
  { 
    url: "https://images.unsplash.com/photo-1542810634-7bc2c7ad0af9?q=80&w=800&auto=format", 
    type: 'image',
    category: "Testing", 
    caption: "OUTREACH: Mobile testing station bringing services directly to the people." 
  },
  { 
    url: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=800&auto=format", 
    type: 'image',
    category: "Education", 
    caption: "TREATMENT: Overview of medications, fitness, and stress management." 
  },

  // VIDEOS
  {
    url: "https://www.youtube.com/embed/X9Hl_t5qEUA",
    type: 'video',
    thumbnailUrl: "https://img.youtube.com/vi/X9Hl_t5qEUA/maxresdefault.jpg",
    category: "Education",
    caption: "VIDEO: Understanding Diabetes - A Visual Guide for Everyone"
  },
  {
    url: "https://www.youtube.com/embed/nJJX59L-X64",
    type: 'video',
    thumbnailUrl: "https://img.youtube.com/vi/nJJX59L-X64/maxresdefault.jpg",
    category: "Testing",
    caption: "VIDEO: Our Testing Outreach in Rural Sierra Leone"
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "What are the early symptoms of diabetes?",
    answer: "Common symptoms include excessive thirst, frequent urination (especially at night), extreme fatigue, blurred vision, and slow-healing sores. If you experience these, visit a clinic for a screening."
  },
  {
    question: "How can I prevent Type 2 diabetes?",
    answer: "Healthy eating (low sugar, high fiber), regular physical activity, and maintaining a healthy weight can significantly reduce your risk. Even small changes, like walking 30 minutes a day, help."
  },
  {
    question: "Is diabetes a 'curse' or spiritual issue?",
    answer: "No. Diabetes is a medical condition where the body cannot properly process sugar. It is not contagious or a curse. It is a biological health issue that can be managed with science-based care."
  }
];
