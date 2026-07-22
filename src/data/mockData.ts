export interface Session {
  id: number;
  date: string;
  location: string;
  participant: string;
}

export interface Individual {
  id: number;
  name: string;
  status: string;
}

export interface Resource {
  id: number;
  type: string;
  quantity: number;
}

export interface DashboardActivity {
  id: number;
  timestamp: string;
  action: string;
  details: string;
}

export const mockSessions: Session[] = [
  {
    id: 1,
    date: '2026-07-21',
    location: 'Downtown Shelter',
    participant: 'John D.',
  },
  {
    id: 2,
    date: '2026-07-22',
    location: 'Community Center',
    participant: 'Sarah M.',
  },
  {
    id: 3,
    date: '2026-07-23',
    location: 'Mission Shelter',
    participant: 'Michael B.',
  },
];

export const mockIndividuals: Individual[] = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Individual ${i + 1}`,
  status: i % 3 === 0 ? 'Active' : i % 3 === 1 ? 'Inactive' : 'Pending',
}));

export const mockResources: Resource[] = [
  { id: 1, type: 'Food', quantity: 156 },
  { id: 2, type: 'Clothing', quantity: 89 },
  { id: 3, type: 'Hygiene Kits', quantity: 234 },
  { id: 4, type: 'Blankets', quantity: 489 },
];

export const mockActivity: DashboardActivity[] = [
  {
    id: 1,
    timestamp: '2026-07-21T14:30:00Z',
    action: 'Session Complete',
    details: 'John D. received resources and completed intake form',
  },
  {
    id: 2,
    timestamp: '2026-07-21T15:45:00Z',
    action: 'Resource Distribution',
    details: 'Food package distributed at Community Center',
  },
  {
    id: 3,
    timestamp: '2026-07-21T16:20:00Z',
    action: 'New Registration',
    details: 'Sarah M. registered as new participant',
  },
];

export const mockMetrics = {
  sessions: 156,
  individuals: 234,
  resources: 489,
};