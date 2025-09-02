import React, { useState } from 'react';
import { Trash2, Edit2, CheckCircle, Circle, Clock, Tag, AlertTriangle } from 'lucide-react';
import { Task } from '../../types';
import { useTasks } from '../../contexts/TaskContext';
import Badge from '../ui/Badge';
import Modal from '../ui/Modal';
import TaskForm from './TaskForm';
import { getRelativeDueDate, isOverdue } from '../../utils/date';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { updateTask, deleteTask } = useTasks();
  const [showEditModal, setShowEditModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high':
        return 'danger';
      case 'medium':
        return 'warning';
      case 'low':
        return 'success';
      default:
        return 'default';
    }
  };
  
  const toggleTaskStatus = () => {
    updateTask(task.id, { completed: !task.completed });
  };
  
  const confirmDelete = () => {
    setIsDeleting(true);
    
    // Small delay to show the animation
    setTimeout(() => {
      deleteTask(task.id);
    }, 300);
  };
  
  const taskClasses = `group relative flex flex-col p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200 ${
    task.completed ? 'bg-gray-50 dark:bg-gray-800/50' : ''
  } ${isDeleting ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`;
  
  const dueStatus = task.dueDate ? getRelativeDueDate(task.dueDate) : null;
  const isTaskOverdue = !task.completed && task.dueDate && isOverdue(task.dueDate);
  
  return (
    <>
      <div className={taskClasses}>
        {/* Task Header */}
        <div className="flex items-start mb-2">
          <button
            onClick={toggleTaskStatus}
            className="flex-shrink-0 mt-0.5 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 focus:outline-none"
            aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.completed ? (
              <CheckCircle className="h-5 w-5 text-emerald-500 dark:text-emerald-400" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
          
          <div className="ml-3 flex-1">
            <h3 className={`text-base font-medium ${task.completed ? 'text-gray-500 dark:text-gray-400 line-through' : 'text-gray-900 dark:text-white'}`}>
              {task.title}
            </h3>
            
            {task.description && (
              <p className={`mt-1 text-sm ${task.completed ? 'text-gray-400 dark:text-gray-500' : 'text-gray-600 dark:text-gray-300'}`}>
                {task.description}
              </p>
            )}
          </div>
        </div>
        
        {/* Task Footer */}
        <div className="flex flex-wrap items-center mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center flex-wrap gap-2">
            {task.category && (
              <div className="flex items-center">
                <Tag className="h-3.5 w-3.5 text-gray-400 mr-1" />
                <span className="text-xs text-gray-600 dark:text-gray-300">{task.category}</span>
              </div>
            )}
            
            <Badge variant={getPriorityColor()} size="sm">
              {task.priority}
            </Badge>
            
            {task.dueDate && (
              <div className={`flex items-center ${isTaskOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-300'}`}>
                {isTaskOverdue ? (
                  <AlertTriangle className="h-3.5 w-3.5 mr-1" />
                ) : (
                  <Clock className="h-3.5 w-3.5 mr-1" />
                )}
                <span className="text-xs">{dueStatus}</span>
              </div>
            )}
          </div>
          
          <div className="ml-auto flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowEditModal(true)}
              className="p-1 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="Edit task"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={confirmDelete}
              className="p-1 text-gray-400 hover:text-red-600 dark:text-gray-500 dark:hover:text-red-400 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
              aria-label="Delete task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Task"
      >
        <TaskForm
          onClose={() => setShowEditModal(false)}
          editTask={{
            id: task.id,
            title: task.title,
            description: task.description,
            priority: task.priority,
            category: task.category,
            dueDate: task.dueDate
          }}
        />
      </Modal>
    </>
  );
};

export default TaskCard;