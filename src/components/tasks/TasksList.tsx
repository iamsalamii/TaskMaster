import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../../contexts/TaskContext';
import TaskCard from './TaskCard';
import TasksFilter from './TasksFilter';
import EmptyState from './EmptyState';
import Modal from '../ui/Modal';
import TaskForm from './TaskForm';
import Button from '../ui/Button';
import { filterTasks, sortTasks } from '../../utils/helpers';

const TasksList: React.FC = () => {
  const {
    tasks,
    activeFilter,
    sortOption,
    sortDirection,
    categoryFilter
  } = useTasks();
  
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Filter and sort tasks
  const filteredTasks = filterTasks(tasks, activeFilter, categoryFilter);
  const sortedTasks = sortTasks(filteredTasks, sortOption, sortDirection);
  
  // Get title based on filters
  const getTitle = () => {
    let title = 'All Tasks';
    
    if (categoryFilter) {
      title = `${categoryFilter} Tasks`;
    }
    
    if (activeFilter === 'active') {
      title = categoryFilter ? `Active ${categoryFilter} Tasks` : 'Active Tasks';
    } else if (activeFilter === 'completed') {
      title = categoryFilter ? `Completed ${categoryFilter} Tasks` : 'Completed Tasks';
    }
    
    return title;
  };
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
          {getTitle()}
        </h1>
        <Button
          variant="primary"
          icon={<Plus className="h-5 w-5" />}
          onClick={() => setShowAddModal(true)}
        >
          Add Task
        </Button>
      </div>
      
      <TasksFilter />
      
      {sortedTasks.length === 0 ? (
        <EmptyState 
          onAddTask={() => setShowAddModal(true)} 
          message={
            categoryFilter 
              ? `No ${activeFilter !== 'all' ? activeFilter + ' ' : ''}tasks in ${categoryFilter}`
              : `No ${activeFilter !== 'all' ? activeFilter + ' ' : ''}tasks`
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {sortedTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
      
      {/* Add Task Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Task"
      >
        <TaskForm onClose={() => setShowAddModal(false)} />
      </Modal>
    </div>
  );
};

export default TasksList;