import React from 'react';
import { ClipboardList, Plus } from 'lucide-react';
import Button from '../ui/Button';

interface EmptyStateProps {
  onAddTask: () => void;
  message?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  onAddTask,
  message = 'You have no tasks yet'
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50 text-center">
      <ClipboardList className="h-12 w-12 text-gray-400 dark:text-gray-500 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">{message}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mb-6">
        Start by creating your first task to keep track of what needs to be done
      </p>
      <Button
        variant="primary"
        icon={<Plus className="h-5 w-5" />}
        onClick={onAddTask}
      >
        Add a new task
      </Button>
    </div>
  );
};

export default EmptyState;