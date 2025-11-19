export interface Incident {
  id: string;
  date: string;
  student: string;
  course: string;
  type: 'leve' | 'grave' | 'gravísima';
  description: string;
  status: 'activo' | 'cerrado';
  assignedTo: string;
}

export interface Metric {
  label: string;
  value: number;
  icon: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  action: string;
  user: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: string;
}

export type UserRole = 'inspector' | 'encargado' | 'coordinador';
