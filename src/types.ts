export type Category = 'Study' | 'Health' | 'Personal';

export interface Task {
  id: string;
  title: string;
  category: Category;
  completed: boolean;
  createdAt: number;
}
