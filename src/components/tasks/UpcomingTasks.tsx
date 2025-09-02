import React, { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useTasks } from '../../contexts/TaskContext';
import { getDaysUntilDue } from '../../utils/date';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';
import Modal from '../ui/Modal';
import TaskForm from './TaskForm';
import Button from '../ui/Button';
import { Task } from '../../types';

const UpcomingTasks: React.FC = () => {
  const { tasks } = useTasks();
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Get tasks that are not completed and have a due date
  const tasksWithDueDates = tasks.filter(task => !task.completed && task.dueDate);
  
  // Group tasks by due date category
  const groupedTasks = {
    overdue: [] as Task[],
    today: [] as Task[],
    tomorrow: [] as Task[],
    thisWeek: [] as Task[],
    later: [] as Task[],
  };
  
  tasksWithDueDates.forEach(task => {
    const daysUntilDue = getDaysUntilDue(task.dueDate);
    
    if (daysUntilDue === null) return;
    
    if (daysUntilDue < 0) {
      groupedTasks.overdue.push(task);
    } else if (daysUntilDue === 0) {
      groupedTasks.today.push(task);
    } else if (daysUntilDue === 1) {
      groupedTasks.tomorrow.push(task);
    } else if (daysUntilDue < 7) {
      groupedTasks.thisWeek.push(task);
    } else {
      groupedTasks.later.push(task);
    }
  });
  
  // Sort tasks in each group by priority (high to low)
  const priorityValues = { high: 3, medium: 2, low: 1 };
  
  Object.keys(groupedTasks).forEach(key => {
    groupedTasks[key as keyof typeof groupedTasks].sort((a, b) => {
      return (priorityValues[b.priority] || 0) - (priorityValues[a.priority] || 0);
    });
  });
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
          Upcoming Tasks
        </h1>
        <Button
          variant="primary"
          icon={<Plus className="h-5 w-5" />}
          onClick={() => setShowAddModal(true)}
        >
          Add Task
        </Button>
      </div>
      
      {tasksWithDueDates.length === 0 ? (
        <EmptyState 
          onAddTask={() => setShowAddModal(true)} 
          message="No upcoming tasks"
        />
      ) : (
        <div className="space-y-8">
          {/* Overdue Tasks */}
          {groupedTasks.overdue.length > 0 && (
            <div>
              <h2 className="flex items-center text-lg font-medium text-red-600 dark:text-red-400 mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                Overdue
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {groupedTasks.overdue.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          
          {/* Today's Tasks */}
          {groupedTasks.today.length > 0 && (
            <div>
              <h2 className="flex items-center text-lg font-medium text-orange-600 dark:text-orange-400 mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                Due Today
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {groupedTasks.today.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          
          {/* Tomorrow's Tasks */}
          {groupedTasks.tomorrow.length > 0 && (
            <div>
              <h2 className="flex items-center text-lg font-medium text-amber-600 dark:text-amber-400 mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                Due Tomorrow
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {groupedTasks.tomorrow.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          
          {/* This Week's Tasks */}
          {groupedTasks.thisWeek.length > 0 && (
            <div>
              <h2 className="flex items-center text-lg font-medium text-emerald-600 dark:text-emerald-400 mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                This Week
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {groupedTasks.thisWeek.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
          
          {/* Later Tasks */}
          {groupedTasks.later.length > 0 && (
            <div>
              <h2 className="flex items-center text-lg font-medium text-gray-600 dark:text-gray-400 mb-4">
                <Calendar className="h-5 w-5 mr-2" />
                Later
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {groupedTasks.later.map(task => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </div>
          )}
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

export default UpcomingTasks;