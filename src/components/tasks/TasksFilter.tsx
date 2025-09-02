import React from 'react';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { useTasks } from '../../contexts/TaskContext';
import Button from '../ui/Button';
import Select from '../ui/Select';
import Badge from '../ui/Badge';
import { FilterStatus, SortOption, SortDirection } from '../../types';

const TasksFilter: React.FC = () => {
  const {
    activeFilter,
    setActiveFilter,
    sortOption,
    setSortOption,
    sortDirection,
    setSortDirection,
    categoryFilter,
    setCategoryFilter
  } = useTasks();
  
  const statusOptions = [
    { value: 'all', label: 'All Tasks' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' }
  ];
  
  const sortOptions = [
    { value: 'createdAt', label: 'Creation Date' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'title', label: 'Title' }
  ];
  
  const handleStatusChange = (value: string) => {
    setActiveFilter(value as FilterStatus);
  };
  
  const handleSortChange = (value: string) => {
    setSortOption(value as SortOption);
  };
  
  const toggleSortDirection = () => {
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  };
  
  const clearCategoryFilter = () => {
    setCategoryFilter(null);
  };
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex items-center text-gray-600 dark:text-gray-300">
          <SlidersHorizontal className="h-5 w-5 mr-2" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        
        <div className="flex flex-wrap gap-3 items-center flex-grow">
          <div className="w-full sm:w-auto">
            <Select
              id="status-filter"
              options={statusOptions}
              value={activeFilter}
              onChange={handleStatusChange}
              fullWidth
            />
          </div>
          
          <div className="w-full sm:w-auto flex-grow">
            <div className="flex items-center">
              <div className="flex-grow">
                <Select
                  id="sort-option"
                  options={sortOptions}
                  value={sortOption}
                  onChange={handleSortChange}
                  fullWidth
                />
              </div>
              <Button
                variant="ghost"
                onClick={toggleSortDirection}
                className="ml-2"
                aria-label={sortDirection === 'asc' ? 'Sort descending' : 'Sort ascending'}
              >
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    sortDirection === 'asc' ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </Button>
            </div>
          </div>
          
          {categoryFilter && (
            <div className="flex items-center p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-md">
              <span className="text-sm text-gray-700 dark:text-gray-300 mr-2">Category:</span>
              <Badge variant="primary">{categoryFilter}</Badge>
              <button
                onClick={clearCategoryFilter}
                className="ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                aria-label="Clear category filter"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TasksFilter;