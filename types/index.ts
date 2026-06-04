/**
 * Shared TypeScript types for CampusLink
 * Centralized type definitions for reusability
 */

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  university?: string;
  department?: string;
  level?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'internship' | 'remote';
  description: string;
  requirements: string[];
  salary?: string;
  postedAt: string;
  deadline?: string;
}

export interface StudyGroup {
  id: string;
  name: string;
  course: string;
  members: number;
  description: string;
  createdAt: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'document' | 'link';
  course: string;
  uploadedBy: string;
  downloads: number;
  uploadedAt: string;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  price: number;
  condition: 'new' | 'used' | 'refurbished';
  category: string;
  description: string;
  images: string[];
  seller: string;
  location: string;
  postedAt: string;
}

export interface Scholarship {
  id: string;
  title: string;
  provider: string;
  amount: string;
  deadline: string;
  requirements: string[];
  description: string;
  link: string;
}
