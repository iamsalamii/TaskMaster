import { Task, User } from '../types';

// User-related storage functions
export const getStoredUser = (): User | null => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setStoredUser = (user: User): void => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const removeStoredUser = (): void => {
  localStorage.removeItem('user');
};

// Task-related storage functions
export const getStoredTasks = (userId: string): Task[] => {
  const tasks = localStorage.getItem(`tasks-${userId}`);
  return tasks ? JSON.parse(tasks) : [];
};

export const setStoredTasks = (userId: string, tasks: Task[]): void => {
  localStorage.setItem(`tasks-${userId}`, JSON.stringify(tasks));
};

// User credentials storage for demo purposes
// In a real app, this would be handled by a backend
export const getStoredUsers = (): Record<string, { name: string; password: string }> => {
  const users = localStorage.getItem('users');
  return users ? JSON.parse(users) : {};
};

export const addStoredUser = (email: string, name: string, password: string): void => {
  const users = getStoredUsers();
  users[email] = { name, password };
  localStorage.setItem('users', JSON.stringify(users));
};

export const validateCredentials = (email: string, password: string): { valid: boolean; name?: string } => {
  const users = getStoredUsers();
  if (users[email] && users[email].password === password) {
    return { valid: true, name: users[email].name };
  }
  return { valid: false };
};