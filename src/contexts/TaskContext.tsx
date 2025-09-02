import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, TaskContextType, FilterStatus, SortOption, SortDirection } from '../types';
import { getStoredTasks, setStoredTasks } from '../utils/localStorage';
import { generateId } from '../utils/helpers';
import { useAuth } from './AuthContext';

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');
  const [sortOption, setSortOption] = useState<SortOption>('createdAt');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Load tasks from localStorage when user changes
  useEffect(() => {
    if (user) {
      const storedTasks = getStoredTasks(user.id);
      setTasks(storedTasks);
    } else {
      setTasks([]);
    }
  }, [user]);

  // Save tasks to localStorage when tasks change
  useEffect(() => {
    if (user) {
      setStoredTasks(user.id, tasks);
    }
  }, [tasks, user]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'userId'>): void => {
    if (!user) return;
    
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      userId: user.id
    };
    
    setTasks(prevTasks => [...prevTasks, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>): void => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === id ? { ...task, ...updates } : task
      )
    );
  };

  const deleteTask = (id: string): void => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        deleteTask,
        activeFilter,
        setActiveFilter,
        sortOption,
        setSortOption,
        sortDirection,
        setSortDirection,
        categoryFilter,
        setCategoryFilter
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};