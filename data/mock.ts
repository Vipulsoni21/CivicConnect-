import { CivicIssue, User } from '../types';

export const MOCK_CITY_CENTER = { lat: 19.0760, lng: 72.8777 }; // Mumbai coordinates

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Jane Doe',
    email: 'jane@example.com',
    civicKarma: 120,
    role: 'citizen',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-2',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    civicKarma: 45,
    role: 'citizen',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'user-3',
    name: 'City Admin',
    email: 'admin@city.gov',
    civicKarma: 0,
    role: 'authority',
    createdAt: new Date().toISOString(),
  }
];

export const mockIssues: CivicIssue[] = [
  {
    id: 'CP-10482',
    title: 'Massive Pothole on Main Arterial Road',
    description: 'Deep asphalt pothole approximately 1 meter wide affecting the left lane. Posing immediate risk to two-wheelers and damaging car suspensions.',
    category: 'potholes',
    severityScore: 8,
    status: 'reported',
    location: {
      latitude: 19.0780,
      longitude: 72.8790,
      address: 'LBS Marg, Near City Mall'
    },
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80',
    reportedBy: 'user-1',
    upvotes: 24,
    createdAt: new Date(Date.now() - 86400000 * 0.1).toISOString(), // 2 hours ago
    updatedAt: new Date(Date.now() - 86400000 * 0.1).toISOString(),
  },
  {
    id: 'CP-10483',
    title: 'Overflowing Garbage Bin',
    description: 'Garbage bin at the park entrance has been overflowing for 3 days. Spreading foul smell and attracting strays.',
    category: 'garbage',
    severityScore: 4,
    status: 'verified',
    location: {
      latitude: 19.0740,
      longitude: 72.8760,
      address: 'Shivaji Park South Entrance'
    },
    imageUrl: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?auto=format&fit=crop&q=80',
    reportedBy: 'user-2',
    upvotes: 42,
    createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 43200000).toISOString(),
  },
  {
    id: 'CP-10484',
    title: 'Broken Streetlight',
    description: 'Streetlight is completely out, making the intersection extremely dark and dangerous at night.',
    category: 'damaged streetlights',
    severityScore: 6,
    status: 'in_progress',
    location: {
      latitude: 19.0790,
      longitude: 72.8740,
      address: 'Station Road Intersection'
    },
    imageUrl: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80',
    reportedBy: 'user-1',
    upvotes: 18,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'CP-10485',
    title: 'Water Pipe Leakage',
    description: 'Fresh water is leaking continuously from the main pipeline. Thousands of liters wasted daily.',
    category: 'water leakage',
    severityScore: 9,
    status: 'resolved',
    location: {
      latitude: 19.0730,
      longitude: 72.8800,
      address: 'Market Yard, Gate 2'
    },
    imageUrl: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80',
    reportedBy: 'user-2',
    upvotes: 85,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), // 10 days ago
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'CP-10486',
    title: 'Broken Pavement',
    description: 'Pavement blocks missing making it dangerous for pedestrians, especially senior citizens.',
    category: 'broken public infrastructure',
    severityScore: 5,
    status: 'reported',
    location: {
      latitude: 19.0770,
      longitude: 72.8750,
      address: 'Link Road, Sector 4'
    },
    imageUrl: 'https://images.unsplash.com/photo-1621245037381-bc0be1522bc0?auto=format&fit=crop&q=80',
    reportedBy: 'user-1',
    upvotes: 8,
    createdAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 0.5).toISOString(),
  },
  {
    id: 'CP-10487',
    title: 'Major Road Sinkhole',
    description: 'Massive sinkhole covering two lanes. Extremely dangerous, traffic is completely halted.',
    category: 'potholes',
    severityScore: 10,
    status: 'reported',
    location: {
      latitude: 19.0800,
      longitude: 72.8700,
      address: 'Western Express Highway'
    },
    imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80',
    reportedBy: 'user-2',
    upvotes: 47,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
    updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  }
];
