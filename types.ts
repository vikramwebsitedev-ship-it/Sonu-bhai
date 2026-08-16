export interface MemoryItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image: string;
  category?: string;
}

export interface TimelineEvent {
  id: string;
  era: string;
  year: string;
  title: string;
  story: string;
  image: string;
  icon?: string;
}

export interface AppreciationCard {
  id: string;
  title: string;
  emoji: string;
  highlight: string;
  description: string;
  badge: string;
}

export interface BirthdayConfig {
  brotherName: string;
  birthdayDate: string; // ISO format or YYYY-MM-DD
  subTitle: string;
  heroPhoto: string;
  starPhoto: string;
  finalPhoto: string;
  photos: string[];
  mainMessage: {
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
  };
  giftMessage: string;
  musicFile: string;
  memories: MemoryItem[];
  timeline: TimelineEvent[];
  appreciation: AppreciationCard[];
}
