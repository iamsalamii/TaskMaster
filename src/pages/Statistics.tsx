import React from 'react';
import { useTasks } from '../contexts/TaskContext';
import ProgressRing from '../components/dashboard/ProgressRing';
import CategoryDistribution from '../components/dashboard/CategoryDistribution';
import PriorityDistribution from '../components/dashboard/PriorityDistribution';
import { getTaskStats, getUniqueCategories } from '../utils/helpers';

const Statistics: React.FC = () => {
  const { tasks } = useTasks();
  const stats = getTaskStats(tasks);
  const categories = getUniqueCategories(tasks);
  
  // Calculate completion rate by date range
  const calculateCompletionTrend = () => {
    // Get tasks completed in the last 7 days vs previous 7 days
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    
    const tasksCompletedLastWeek = tasks.filter(task => {
      const completedDate = task.completed ? new Date(task.createdAt) : null;
      return completedDate && completedDate >= oneWeekAgo && completedDate <= now;
    }).length;
    
    const tasksCompletedPreviousWeek = tasks.filter(task => {
      const completedDate = task.completed ? new Date(task.createdAt) : null;
      return completedDate && completedDate >= twoWeeksAgo && completedDate < oneWeekAgo;
    }).length;
    
    // Calculate percent change
    if (tasksCompletedPreviousWeek === 0) return tasksCompletedLastWeek > 0 ? 100 : 0;
    
    const percentChange = Math.round(
      ((tasksCompletedLastWeek - tasksCompletedPreviousWeek) / tasksCompletedPreviousWeek) * 100
    );
    
    return {
      current: tasksCompletedLastWeek,
      previous: tasksCompletedPreviousWeek,
      percentChange,
      isPositive: percentChange >= 0
    };
  };
  
  const completionTrend = calculateCompletionTrend();
  
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Statistics
      </h1>
      
      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center justify-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Completion Rate</h3>
          <ProgressRing
            progress={stats.completionRate}
            size={140}
            label="Completion Rate"
            progressColor="#4F46E5"
            className="mb-4"
          />
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            {stats.completed} of {stats.total} tasks completed
          </p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Task Summary</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">Total Tasks:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.total}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">Active Tasks:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.active}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">Completed Tasks:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.completed}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
              <span className="text-sm text-gray-600 dark:text-gray-300">Categories:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{categories.length}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-300">Avg. Tasks per Category:</span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">
                {categories.length > 0 ? Math.round(stats.total / categories.length * 10) / 10 : 0}
              </span>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Weekly Productivity</h3>
          
          <div className="flex flex-col items-center justify-center h-full">
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {completionTrend.current}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
              Tasks completed this week
            </p>
            
            {completionTrend.percentChange !== 0 && (
              <div className={`text-sm ${completionTrend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {completionTrend.isPositive ? '↑' : '↓'} {Math.abs(completionTrend.percentChange)}% from last week
              </div>
            )}
            
            {completionTrend.percentChange === 0 && completionTrend.previous > 0 && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Same as last week
              </div>
            )}
            
            {completionTrend.previous === 0 && completionTrend.current === 0 && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                No tasks completed recently
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Priority and Category Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PriorityDistribution />
        <CategoryDistribution />
      </div>
    </div>
  );
};

export default Statistics;