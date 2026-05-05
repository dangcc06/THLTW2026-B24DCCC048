import { Task, TaskStats } from '@/models/TH09';
import dayjs from 'dayjs';

const STORAGE_KEY = 'th09_tasks';

export const getTasks = (): Task[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading tasks:', error);
    return [];
  }
};

export const saveTasks = (tasks: Task[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
};

export const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task => {
  const tasks = getTasks();
  const newTask: Task = {
    ...task,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

export const updateTask = (id: string, updates: Partial<Task>): Task | null => {
  const tasks = getTasks();
  const index = tasks.findIndex(task => task.id === id);
  if (index === -1) return null;

  tasks[index] = {
    ...tasks[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveTasks(tasks);
  return tasks[index];
};

export const deleteTask = (id: string): boolean => {
  const tasks = getTasks();
  const filteredTasks = tasks.filter(task => task.id !== id);
  if (filteredTasks.length === tasks.length) return false;
  saveTasks(filteredTasks);
  return true;
};

export const getTaskStats = (): TaskStats => {
  const tasks = getTasks();
  const now = dayjs();

  return {
    total: tasks.length,
    completed: tasks.filter(task => task.status === 'done').length,
    overdue: tasks.filter(task => {
      return task.status !== 'done' && dayjs(task.deadline).isBefore(now, 'day');
    }).length,
  };
};

export const moveTask = (taskId: string, newStatus: Task['status']): boolean => {
  return updateTask(taskId, { status: newStatus }) !== null;
};