import React from 'react';
import { useTasks } from '../../contexts/TaskContext';
import { getUniqueCategories } from '../../utils/helpers';

interface CategoryDistributionProps {
  className?: string;
}

const CategoryDistribution: React.FC<CategoryDistributionProps> = ({ className = '' }) => {
  const { tasks } = useTasks();
  const categories = getUniqueCategories(tasks);
  
  // Calculate task count by category
  const categoryData = categories.map(category => {
    const tasksInCategory = tasks.filter(task => task.category === category);
    const totalCount = tasksInCategory.length;
    const completedCount = tasksInCategory.filter(task => task.completed).length;
    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    
    return {
      name: category,
      total: totalCount,
      completed: completedCount,
      active: totalCount - completedCount,
      completionRate
    };
  });
  
  // Sort categories by total task count (descending)
  categoryData.sort((a, b) => b.total - a.total);
  
  // Generate colors for bars
  const getBarColor = (index: number) => {
    const colors = [
      'bg-indigo-500 dark:bg-indigo-600',
      'bg-emerald-500 dark:bg-emerald-600',
      'bg-amber-500 dark:bg-amber-600',
      'bg-sky-500 dark:bg-sky-600',
      'bg-purple-500 dark:bg-purple-600',
      'bg-rose-500 dark:bg-rose-600',
      'bg-lime-500 dark:bg-lime-600',
      'bg-cyan-500 dark:bg-cyan-600'
    ];
    
    return colors[index % colors.length];
  };
  
  if (categories.length === 0) {
    return (
      <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Category Distribution</h3>
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">No categories available yet</p>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Create tasks with categories to see distribution</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 ${className}`}>
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Category Distribution</h3>
      
      <div className="space-y-6">
        {categoryData.map((category, index) => (
          <div key={category.name} className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full ${getBarColor(index)} mr-2`}></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{category.name}</span>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 flex space-x-2">
                <span>{category.completed}/{category.total} completed</span>
                <span>({category.completionRate}%)</span>
              </div>
            </div>
            
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getBarColor(index)} rounded-full transition-all duration-500`}
                style={{ width: `${category.completionRate}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDistribution;