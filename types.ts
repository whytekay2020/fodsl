
export interface ImpactStat {
  icon: string;
  label: string;
  value: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription: string;
}

export interface GalleryItem {
  url: string;
  type: 'image' | 'video';
  thumbnailUrl?: string;
  category: 'Education' | 'Testing' | 'Events';
  caption: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  quote: string;
  imageUrl: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
