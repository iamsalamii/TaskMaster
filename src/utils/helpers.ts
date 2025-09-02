import { v4 as uuidv4 } from 'uuid';
import { Task, SortOption, SortDirection, FilterStatus } from '../types';

export const generateId = (): string => {
  return uuidv4();
};

export const getUniqueCategories = (tasks: Task[]): string[] => {
  const categories = tasks.map(task => task.category);
  return [...new Set(categories)].filter(Boolean);
};

export const getTaskStats = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const highPriority = tasks.filter(task => task.priority === 'high').length;
  const mediumPriority = tasks.filter(task => task.priority === 'medium').length;
  const lowPriority = tasks.filter(task => task.priority === 'low').length;
  
  return {
    total,
    completed,
    active,
    completionRate,
    highPriority,
    mediumPriority,
    lowPriority
  };
};

export const filterTasks = (
  tasks: Task[],
  statusFilter: FilterStatus,
  categoryFilter: string | null
): Task[] => {
  return tasks.filter(task => {
    // Filter by status
    if (statusFilter === 'active' && task.completed) return false;
    if (statusFilter === 'completed' && !task.completed) return false;
    
    // Filter by category
    if (categoryFilter && task.category !== categoryFilter) return false;
    
    return true;
  });
};

export const sortTasks = (
  tasks: Task[],
  sortOption: SortOption,
  sortDirection: SortDirection
): Task[] => {
  return [...tasks].sort((a, b) => {
    let result = 0;
    
    switch (sortOption) {
      case 'title':
        result = a.title.localeCompare(b.title);
        break;
      case 'dueDate':
        // Handle null due dates
        if (!a.dueDate && !b.dueDate) result = 0;
        else if (!a.dueDate) result = 1;
        else if (!b.dueDate) result = -1;
        else result = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        break;
      case 'priority':
        const priorityMap = { high: 3, medium: 2, low: 1 };
        result = (priorityMap[a.priority] || 0) - (priorityMap[b.priority] || 0);
        break;
      case 'createdAt':
      default:
        result = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    
    // Apply sort direction
    return sortDirection === 'asc' ? result : -result;
  });
};