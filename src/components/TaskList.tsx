import { CheckCircle2, Circle, BookOpen, Heart, User } from 'lucide-react';
import { Task, Category } from '../types';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
}

const categoryConfig = {
  Study: { icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-300', accent: 'text-blue-700' },
  Health: { icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-300', accent: 'text-rose-700' },
  Personal: { icon: User, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-300', accent: 'text-amber-700' },
};

export default function TaskList({ tasks, onToggleTask }: TaskListProps) {
  const groupedTasks = tasks.reduce((acc, task) => {
    if (!acc[task.category]) {
      acc[task.category] = [];
    }
    acc[task.category].push(task);
    return acc;
  }, {} as Record<Category, Task[]>);

  const categories: Category[] = ['Study', 'Health', 'Personal'];

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-200">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
          <span className="text-xl">📋</span>
        </div>
        <p className="text-gray-700 font-medium">No tasks yet</p>
        <p className="text-gray-500 text-sm mt-1">Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categoryTasks = groupedTasks[category] || [];
        if (categoryTasks.length === 0) return null;

        const config = categoryConfig[category];
        const Icon = config.icon;
        const completedCount = categoryTasks.filter(t => t.completed).length;

        return (
          <div key={category} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
            <div className={`${config.bg} px-6 py-4 flex items-center justify-between border-b border-gray-200`}>
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${config.bg} border ${config.border}`}>
                  <Icon size={18} className={config.color} />
                </div>
                <h3 className="font-bold text-gray-900 text-base">{category}</h3>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{completedCount}</p>
                  <p className="text-xs text-gray-600">{categoryTasks.length} total</p>
                </div>
              </div>
            </div>
            <ul className="divide-y divide-gray-100">
              {categoryTasks.map((task, index) => (
                <li
                  key={task.id}
                  className={`px-6 py-4 hover:bg-gray-50 transition-all cursor-pointer group ${
                    index === categoryTasks.length - 1 ? '' : ''
                  }`}
                  onClick={() => onToggleTask(task.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      {task.completed ? (
                        <CheckCircle2 className="text-teal-600 flex-shrink-0" size={24} />
                      ) : (
                        <Circle className="text-gray-300 flex-shrink-0 group-hover:text-gray-400 transition-colors" size={24} />
                      )}
                    </div>
                    <span
                      className={`flex-1 text-base transition-all ${
                        task.completed
                          ? 'text-gray-400 line-through'
                          : 'text-gray-900 group-hover:text-gray-700'
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
