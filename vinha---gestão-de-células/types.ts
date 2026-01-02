
export enum UserRole {
  ADMIN = 'ADMIN',
  SUPERVISOR = 'SUPERVISOR',
  LEADER = 'LEADER',
  MEMBER = 'MEMBER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  cellId?: string;
}

export interface BibleBook {
  name: string;
  abbrev: string;
  apiKey: string;
  chapters: number;
  group: 'AT' | 'NT';
}

export interface BibleVerse {
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleContent {
  book_name: string;
  chapter: number;
  verses: BibleVerse[];
}

export interface Cell {
  id: string;
  name: string;
  leader: string;
  supervisor: string;
  address: string;
  lat: number;
  lng: number;
  meetingDay: string;
  meetingTime: string;
}

export interface Study {
  id: number;
  week: number;
  theme: string;
  bibleBase: string;
  intro: string;
  development: string[];
  questions: string[];
  application: string;
  prayer: string;
  isCompleted?: boolean;
}

export interface Devotional {
  id?: string;
  date: string;
  verse: string;
  reference: string;
  message: string;
  application: string;
  prayer: string;
}

export interface Dynamic {
  id: number;
  name: string;
  theme: 'Comunhão' | 'Evangelismo' | 'Quebra-gelo' | 'Discipulado';
  objective: string;
  materials: string[];
  steps: string[];
  estimatedTime: string;
  biblicalContext: string;
}

export interface CellReport {
  id: string;
  date: string;
  leaderName: string;
  cellName: string;
  attendees: number;
  visitors: number;
  decisions: number;
  offerings: number;
  prayerRequests: string;
  observations: string;
}
