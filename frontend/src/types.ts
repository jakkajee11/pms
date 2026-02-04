export interface Objective {
  id: string;
  userId: string;
  title: string;
  description: string;
  weight: number;
  progress: number;
  status: 'Draft' | 'PendingApproval' | 'Approved' | 'Rejected';
  comments?: string;
}
