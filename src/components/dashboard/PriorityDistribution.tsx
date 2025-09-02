import React from 'react';
import { useTasks } from '../../contexts/TaskContext';

interface PriorityDistributionProps {
  className?: string;
}

const PriorityDistribution: React.FC<PriorityDistributionProps> = ({ className = '' }) => {
  const { tasks } = useTasks();
  
  // Calculate task count by priority
  const priorities = {
    high: {
      total: tasks.filter(task => task.priority === 'high').length,
      completed: tasks.filter(task => task.priority === 'high' && task.completed).length,
      color: 'bg-red-500 dark:bg-red-600'
    },
    medium: {
      total: tasks.filter(task => task.priority === 'medium').length,
      completed: tasks.filter(task => task.priority === 'medium' && task.completed).length,
      color: 'bg-amber-500 dark:bg-amber-600'
    },
    low: {
      total: tasks.filter(task => task.priority === 'low').length,
      completed: tasks.filter(task => task.priority === 'low' && task.completed).length,
      color: 'bg-green-500 dark:bg-green-600'
    }
  };
  
  // Calculate total tasks
  const totalTasks = tasks.length;
  
  // Calculate percentages
  const getPercentage = (count: number) => {
    if (totalTasks === 0) return 0;
    return Math.round((count / totalTasks) * 100);
  };
  
  const highPercentage = getPercentage(priorities.high.total);
  const mediumPercentage = getPercentage(priorities.medium.total);
  const lowPercentage = getPercentage(priorities.low.total);
  
  if (totalTasks === 0) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Priority Distribution</h3>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">No tasks available yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Create tasks to see priority distribution</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Priority Distribution</h3>
      
      <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden flex">
        <div
          className={`h-full ${priorities.high.color} transition-all duration-500`}
          style={{ width: `${highPercentage}%` }}
        ></div>
        <div
          className={`h-full ${priorities.medium.color} transition-all duration-500`}
          style={{ width: `${mediumPercentage}%` }}
        ></div>
        <div
          className={`h-full ${priorities.low.color} transition-all duration-500`}
          style={{ width: `${lowPercentage}%` }}
        ></div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="space-y-1">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-red-500 dark:bg-red-600 mr-2"></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">High</span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {priorities.high.total} tasks ({highPercentage}%)
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500">
            {priorities.high.completed} completed
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-amber-500 dark:bg-amber-600 mr-2"></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Medium</span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {priorities.medium.total} tasks ({mediumPercentage}%)
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500">
            {priorities.medium.completed} completed
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 dark:bg-green-600 mr-2"></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Low</span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {priorities.low.total} tasks ({lowPercentage}%)
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500">
            {priorities.low.completed} completed
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriorityDistribution;