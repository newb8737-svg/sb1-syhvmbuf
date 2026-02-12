import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { Task, Category } from './types';
import { loadTasks, saveTasks } from './storage';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ProgressBar from './components/ProgressBar';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    setTasks(loadTasks());
  }, []);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const handleAddTask = (title: string, category: Category) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      category,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const completedCount = tasks.filter(task => task.completed).length;
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
        <header className="mb-10 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-teal-600 to-emerald-600 rounded-xl">
                <Calendar className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Daily Focus</h1>
                <p className="text-sm text-gray-600 mt-0.5">Planner</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
            <p className="text-gray-700 font-medium text-base">{today}</p>
            <div className="text-sm text-gray-600">
              {tasks.length === 0 ? (
                <span>Ready to add your first task</span>
              ) : (
                <span className="font-medium text-teal-700">
                  {completedCount === tasks.length ? '✓ All tasks completed!' : `${tasks.length} tasks • ${completedCount} completed`}
                </span>
              )}
            </div>
          </div>
        </header>

        {tasks.length > 0 && (
          <div className="mb-10 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <ProgressBar completed={completedCount} total={tasks.length} />
          </div>
        )}

        <div className="space-y-6">
          <TaskForm onAddTask={handleAddTask} />
          <TaskList tasks={tasks} onToggleTask={handleToggleTask} />
        </div>
      </div>
    </div>
  );
}

export default App;
