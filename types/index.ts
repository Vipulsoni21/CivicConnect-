export type IssueCategory =
  | 'potholes'
  | 'broken roads'
  | 'garbage'
  | 'overflowing drains'
  | 'damaged streetlights'
  | 'water leakage'
  | 'broken public infrastructure'
  | 'illegal dumping'
  | 'traffic-related hazards'
  | 'other local civic issues';

export type IssueStatus = 'reported' | 'verified' | 'in_progress' | 'resolved' | 'dismissed';

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  civicKarma: number;
  role: 'citizen' | 'authority' | 'admin';
  createdAt: string;
}

export interface CivicIssue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  severityScore: number; // 1-10
  status: IssueStatus;
  location: Location;
  imageUrl: string;
  reportedBy: string; // User ID
  upvotes: number;
  createdAt: string;
  updatedAt: string;
}
