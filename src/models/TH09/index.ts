export interface Task {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO date string
  priority: 'high' | 'medium' | 'low';
  tags: string[];
  status: 'todo' | 'in-progress' | 'done';
  createdAt: string;
  updatedAt: string;
}

export interface TaskStats {
  total: number;
  completed: number;
  overdue: number;
}

export type TaskStatus = Task['status'];
export type TaskPriority = Task['priority'];