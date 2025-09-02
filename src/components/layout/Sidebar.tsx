import React, { useState } from 'react';
import { 
  Home, 
  CheckSquare, 
  Tag, 
  Clock, 
  BarChart2, 
  Menu, 
  X, 
  Plus,
  Filter,
  FileClock
} from 'lucide-react';
import { useTasks } from '../../contexts/TaskContext';
import { getUniqueCategories } from '../../utils/helpers';
import Badge from '../ui/Badge';

interface SidebarProps {
  currentPage: string;
  onChangePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentPage, onChangePage }) => {
  const { tasks, categoryFilter, setCategoryFilter } = useTasks();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const categories = getUniqueCategories(tasks);
  
  const navigation = [
    { name: 'Dashboard', icon: Home, id: 'dashboard' },
    { name: 'All Tasks', icon: CheckSquare, id: 'tasks' },
    { name: 'Coming Up', icon: FileClock, id: 'upcoming' },
    { name: 'Statistics', icon: BarChart2, id: 'statistics' },
  ];
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const handleNavigate = (id: string) => {
    onChangePage(id);
    setIsMobileMenuOpen(false);
  };
  
  const handleCategoryClick = (category: string) => {
    setCategoryFilter(categoryFilter === category ? null : category);
    if (currentPage !== 'tasks') {
      onChangePage('tasks');
    }
    setIsMobileMenuOpen(false);
  };
  
  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-30">
        <button
          onClick={toggleMobileMenu}
          className="p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>
      
      {/* Sidebar for desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-full">
        <div className="p-4 flex-1 overflow-y-auto">
          <nav className="space-y-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`flex items-center px-3 py-2 text-sm font-medium rounded-md w-full text-left ${
                  currentPage === item.id
                    ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-200'
                    : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800'
                }`}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 ${
                    currentPage === item.id
                      ? 'text-indigo-500 dark:text-indigo-400'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                />
                {item.name}
              </button>
            ))}
          </nav>
          
          {categories.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center px-3 mb-2">
                <Tag className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                <h3 className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-300">Categories</h3>
              </div>
              <div className="space-y-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className={`flex items-center justify-between px-3 py-2 text-sm font-medium rounded-md w-full text-left ${
                      categoryFilter === category
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-200'
                        : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800'
                    }`}
                  >
                    <span>{category}</span>
                    <Badge variant="primary" size="sm">
                      {tasks.filter(task => task.category === category).length}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
      
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-20 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50" 
            aria-hidden="true"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Sidebar */}
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white dark:bg-gray-900 shadow-xl">
            <div className="pt-16 pb-4 flex-1 h-0 overflow-y-auto">
              <nav className="px-2 space-y-1">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavigate(item.id)}
                    className={`flex items-center px-3 py-2 text-base font-medium rounded-md w-full text-left ${
                      currentPage === item.id
                        ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-200'
                        : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800'
                    }`}
                  >
                    <item.icon
                      className={`mr-3 h-5 w-5 ${
                        currentPage === item.id
                          ? 'text-indigo-500 dark:text-indigo-400'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    />
                    {item.name}
                  </button>
                ))}
              </nav>
              
              {categories.length > 0 && (
                <div className="mt-8 px-2">
                  <div className="flex items-center px-3 mb-2">
                    <Tag className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                    <h3 className="ml-2 text-base font-medium text-gray-600 dark:text-gray-300">Categories</h3>
                  </div>
                  <div className="space-y-1">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => handleCategoryClick(category)}
                        className={`flex items-center justify-between px-3 py-2 text-base font-medium rounded-md w-full text-left ${
                          categoryFilter === category
                            ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-200'
                            : 'text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800'
                        }`}
                      >
                        <span>{category}</span>
                        <Badge variant="primary" size="sm">
                          {tasks.filter(task => task.category === category).length}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Bottom navigation for mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 z-10">
        <div className="flex justify-around">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center p-3 text-xs ${
                currentPage === item.id
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <item.icon className="h-6 w-6 mb-1" />
              <span>{item.name}</span>
            </button>
          ))}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="flex flex-col items-center p-3 text-xs text-gray-600 dark:text-gray-400"
          >
            <Filter className="h-6 w-6 mb-1" />
            <span>Filters</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;