export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'pending' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  photos: string[];
  citizenName: string;
  citizenEmail: string;
  citizenPhone: string;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  department?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  createdAt: string;
  issueId?: string;
}

export const categories = [
  { value: 'roads', label: 'Roads & Potholes', icon: '🛣️' },
  { value: 'streetlights', label: 'Street Lights', icon: '💡' },
  { value: 'drainage', label: 'Drainage & Sewage', icon: '🚰' },
  { value: 'garbage', label: 'Garbage Collection', icon: '🗑️' },
  { value: 'parks', label: 'Parks & Recreation', icon: '🌳' },
  { value: 'water', label: 'Water Supply', icon: '💧' },
  { value: 'traffic', label: 'Traffic Signals', icon: '🚦' },
  { value: 'other', label: 'Other Issues', icon: '📋' },
];

export const departments = [
  { value: 'public-works', label: 'Public Works Department' },
  { value: 'sanitation', label: 'Sanitation Department' },
  { value: 'parks-rec', label: 'Parks & Recreation' },
  { value: 'traffic', label: 'Traffic Management' },
  { value: 'water-supply', label: 'Water Supply Board' },
  { value: 'electrical', label: 'Electrical Department' },
];

export const technicians = [
  { value: 'john-doe', label: 'John Doe', department: 'public-works' },
  { value: 'jane-smith', label: 'Jane Smith', department: 'public-works' },
  { value: 'mike-johnson', label: 'Mike Johnson', department: 'sanitation' },
  { value: 'sarah-williams', label: 'Sarah Williams', department: 'parks-rec' },
  { value: 'david-brown', label: 'David Brown', department: 'traffic' },
  { value: 'emily-davis', label: 'Emily Davis', department: 'water-supply' },
  { value: 'robert-wilson', label: 'Robert Wilson', department: 'electrical' },
];

export const mockIssues: Issue[] = [
  {
    id: 'ISS-001',
    title: 'Large pothole on Main Street',
    description: 'There is a large pothole near the intersection of Main Street and Oak Avenue. It poses a danger to vehicles and pedestrians.',
    category: 'roads',
    status: 'pending',
    priority: 'high',
    location: {
      address: '123 Main Street, Downtown',
      lat: 40.7128,
      lng: -74.0060,
    },
    photos: ['https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400'],
    citizenName: 'Alice Johnson',
    citizenEmail: 'alice@email.com',
    citizenPhone: '555-0101',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'ISS-002',
    title: 'Street light not working',
    description: 'The street light at the corner of Elm Street has been out for over a week. The area is very dark at night.',
    category: 'streetlights',
    status: 'in-progress',
    priority: 'medium',
    location: {
      address: '456 Elm Street, Westside',
      lat: 40.7580,
      lng: -73.9855,
    },
    photos: [],
    citizenName: 'Bob Martinez',
    citizenEmail: 'bob@email.com',
    citizenPhone: '555-0102',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-16T09:15:00Z',
    assignedTo: 'robert-wilson',
    department: 'electrical',
  },
  {
    id: 'ISS-003',
    title: 'Blocked storm drain',
    description: 'The storm drain on Park Avenue is completely blocked with debris. During rain, water floods the street.',
    category: 'drainage',
    status: 'resolved',
    priority: 'high',
    location: {
      address: '789 Park Avenue, Eastside',
      lat: 40.7614,
      lng: -73.9776,
    },
    photos: ['https://images.unsplash.com/photo-1584824486509-112e4181ff6b?w=400'],
    citizenName: 'Carol White',
    citizenEmail: 'carol@email.com',
    citizenPhone: '555-0103',
    createdAt: '2024-01-10T08:45:00Z',
    updatedAt: '2024-01-17T16:30:00Z',
    assignedTo: 'mike-johnson',
    department: 'sanitation',
  },
  {
    id: 'ISS-004',
    title: 'Overflowing garbage bin',
    description: 'The public garbage bin at Central Park entrance has been overflowing for 3 days. It is causing bad smell and attracting pests.',
    category: 'garbage',
    status: 'pending',
    priority: 'medium',
    location: {
      address: 'Central Park South Entrance',
      lat: 40.7649,
      lng: -73.9733,
    },
    photos: [],
    citizenName: 'David Lee',
    citizenEmail: 'david@email.com',
    citizenPhone: '555-0104',
    createdAt: '2024-01-17T11:00:00Z',
    updatedAt: '2024-01-17T11:00:00Z',
  },
  {
    id: 'ISS-005',
    title: 'Broken park bench',
    description: 'The wooden bench near the playground in Riverside Park has broken slats and is unsafe to sit on.',
    category: 'parks',
    status: 'in-progress',
    priority: 'low',
    location: {
      address: 'Riverside Park, Playground Area',
      lat: 40.8006,
      lng: -73.9712,
    },
    photos: ['https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400'],
    citizenName: 'Emma Garcia',
    citizenEmail: 'emma@email.com',
    citizenPhone: '555-0105',
    createdAt: '2024-01-12T15:30:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    assignedTo: 'sarah-williams',
    department: 'parks-rec',
  },
  {
    id: 'ISS-006',
    title: 'Water leak on residential street',
    description: 'There is a water leak from the main supply pipe on Oak Street. Water has been running for hours.',
    category: 'water',
    status: 'resolved',
    priority: 'high',
    location: {
      address: '321 Oak Street, Northside',
      lat: 40.7831,
      lng: -73.9712,
    },
    photos: [],
    citizenName: 'Frank Thompson',
    citizenEmail: 'frank@email.com',
    citizenPhone: '555-0106',
    createdAt: '2024-01-08T07:00:00Z',
    updatedAt: '2024-01-08T18:00:00Z',
    assignedTo: 'emily-davis',
    department: 'water-supply',
  },
  {
    id: 'ISS-007',
    title: 'Malfunctioning traffic signal',
    description: 'The traffic signal at Broadway and 5th Avenue intersection is stuck on red. Causing major traffic delays.',
    category: 'traffic',
    status: 'in-progress',
    priority: 'high',
    location: {
      address: 'Broadway & 5th Avenue Intersection',
      lat: 40.7484,
      lng: -73.9857,
    },
    photos: [],
    citizenName: 'Grace Kim',
    citizenEmail: 'grace@email.com',
    citizenPhone: '555-0107',
    createdAt: '2024-01-17T08:30:00Z',
    updatedAt: '2024-01-17T09:45:00Z',
    assignedTo: 'david-brown',
    department: 'traffic',
  },
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    title: 'Issue Resolved',
    message: 'Your reported issue "Blocked storm drain" has been resolved. Thank you for your contribution to making our city better!',
    type: 'success',
    read: false,
    createdAt: '2024-01-17T16:30:00Z',
    issueId: 'ISS-003',
  },
  {
    id: 'NOT-002',
    title: 'Issue Update',
    message: 'Your reported issue "Street light not working" is now being worked on by our electrical team.',
    type: 'info',
    read: false,
    createdAt: '2024-01-16T09:15:00Z',
    issueId: 'ISS-002',
  },
  {
    id: 'NOT-003',
    title: 'New Issue Submitted',
    message: 'Your issue "Large pothole on Main Street" has been submitted successfully. We will review it shortly.',
    type: 'info',
    read: true,
    createdAt: '2024-01-15T10:30:00Z',
    issueId: 'ISS-001',
  },
  {
    id: 'NOT-004',
    title: 'Priority Updated',
    message: 'The priority of your issue "Malfunctioning traffic signal" has been set to HIGH due to safety concerns.',
    type: 'warning',
    read: true,
    createdAt: '2024-01-17T09:00:00Z',
    issueId: 'ISS-007',
  },
];

export const dashboardStats = {
  citizen: {
    total: 7,
    pending: 2,
    inProgress: 3,
    resolved: 2,
  },
  admin: {
    total: 156,
    pending: 42,
    inProgress: 67,
    resolved: 47,
    thisWeek: 23,
    avgResolutionTime: '3.2 days',
  },
};

export const categoryStats = [
  { category: 'Roads & Potholes', count: 45, color: 'hsl(217, 91%, 60%)' },
  { category: 'Street Lights', count: 28, color: 'hsl(38, 92%, 50%)' },
  { category: 'Drainage', count: 22, color: 'hsl(199, 89%, 48%)' },
  { category: 'Garbage', count: 31, color: 'hsl(142, 76%, 36%)' },
  { category: 'Parks', count: 15, color: 'hsl(262, 83%, 58%)' },
  { category: 'Water Supply', count: 12, color: 'hsl(0, 84%, 60%)' },
  { category: 'Traffic', count: 3, color: 'hsl(315, 70%, 50%)' },
];
