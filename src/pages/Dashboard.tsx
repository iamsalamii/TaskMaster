import React, { useState } from 'react';
import { CheckSquare, Clock, Tag, AlertTriangle, Plus } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';
import StatCard from '../components/dashboard/StatCard';
import ProgressRing from '../components/dashboard/ProgressRing';
import CategoryDistribution from '../components/dashboard/CategoryDistribution';
import PriorityDistribution from '../components/dashboard/PriorityDistribution';
import Modal from '../components/ui/Modal';
import TaskForm from '../components/tasks/TaskForm';
import Button from '../components/ui/Button';
import { getTaskStats } from '../utils/helpers';
import { isOverdue } from '../utils/date';

const Dashboard: React.FC = () => {
  const { tasks } = useTasks();
  const [showAddModal, setShowAddModal] = useState(false);
  
  const stats = getTaskStats(tasks);
  const overdueCount = tasks.filter(task => !task.completed && task.dueDate && isOverdue(task.dueDate)).length;
  const dueTodayCount = tasks.filter(task => {
    if (!task.dueDate || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate.getTime() === today.getTime();
  }).length;
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-0">
          Dashboard
        </h1>
        <Button
          variant="primary"
          icon={<Plus className="h-5 w-5" />}
          onClick={() => setShowAddModal(true)}
        >
          Add Task
        </Button>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Total Tasks" 
          value={stats.total} 
          description={stats.active ? `${stats.active} active tasks` : 'No active tasks'}
          icon={<CheckSquare className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />}
        />
        
        <StatCard 
          title="Completed" 
          value={stats.completed} 
          description={stats.total ? `${stats.completionRate}% completion rate` : 'No tasks yet'}
          icon={<CheckSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
        />
        
        <StatCard 
          title="Due Today" 
          value={dueTodayCount} 
          description={dueTodayCount ? 'Tasks to complete today' : 'Nothing due today'}
          icon={<Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />}
        />
        
        <StatCard 
          title="Overdue" 
          value={overdueCount} 
          description={overdueCount ? 'Tasks past their due date' : 'No overdue tasks'}
          icon={<AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />}
        />
      </div>
      
      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col items-center justify-center lg:col-span-1">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Overall Progress</h3>
          <ProgressRing
            progress={stats.completionRate}
            size={160}
            label="Completion Rate"
            progressColor="#4F46E5"
            className="mb-6"
          />
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            {stats.completed} of {stats.total} tasks completed
          </p>
        </div>
        
        <div className="lg:col-span-2">
          <CategoryDistribution className="h-full" />
        </div>
      </div>
      
      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PriorityDistribution className="h-full" />
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 lg:col-span-1">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Priority Breakdown</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 dark:bg-red-600 mr-2"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">High Priority</span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.highPriority}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-amber-500 dark:bg-amber-600 mr-2"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Medium Priority</span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.mediumPriority}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-green-500 dark:bg-green-600 mr-2"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Low Priority</span>
              </div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.lowPriority}</span>
            </div>
          </div>
        </div>
      </div>
      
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

export default Dashboard;