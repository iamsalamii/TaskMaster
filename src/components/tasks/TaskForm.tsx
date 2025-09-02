import React, { useState } from 'react';
import { Calendar } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { useTasks } from '../../contexts/TaskContext';
import { getUniqueCategories } from '../../utils/helpers';

interface TaskFormProps {
  onClose: () => void;
  editTask?: {
    id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    category: string;
    dueDate: string | null;
  };
}

const TaskForm: React.FC<TaskFormProps> = ({ onClose, editTask }) => {
  const { tasks, addTask, updateTask } = useTasks();
  const existingCategories = getUniqueCategories(tasks);
  
  const [title, setTitle] = useState(editTask?.title || '');
  const [description, setDescription] = useState(editTask?.description || '');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>(editTask?.priority || 'medium');
  const [category, setCategory] = useState(editTask?.category || '');
  const [dueDate, setDueDate] = useState(editTask?.dueDate || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isNewCategory, setIsNewCategory] = useState(!editTask?.category || !existingCategories.includes(editTask.category));
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Record<string, string> = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!category.trim() && !isNewCategory) {
      newErrors.category = 'Category is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    if (editTask) {
      updateTask(editTask.id, {
        title,
        description,
        priority,
        category,
        dueDate: dueDate || null
      });
    } else {
      addTask({
        title,
        description,
        completed: false,
        priority,
        category,
        dueDate: dueDate || null
      });
    }
    
    onClose();
  };
  
  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];
  
  const categoryOptions = [
    ...existingCategories.map(cat => ({ value: cat, label: cat })),
    { value: 'new', label: '+ Add new category' }
  ];
  
  const handleCategoryChange = (value: string) => {
    if (value === 'new') {
      setIsNewCategory(true);
      setCategory('');
    } else {
      setIsNewCategory(false);
      setCategory(value);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        id="title"
        label="Task Title"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        fullWidth
        required
      />
      
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Description
        </label>
        <textarea
          id="description"
          rows={3}
          className="w-full rounded-md shadow-sm border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Add details about this task"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Select
          id="priority"
          label="Priority"
          options={priorityOptions}
          value={priority}
          onChange={(value) => setPriority(value as 'low' | 'medium' | 'high')}
          fullWidth
        />
        
        {isNewCategory ? (
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="new-category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                New Category
              </label>
              {existingCategories.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsNewCategory(false)}
                  className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-500"
                >
                  Select existing
                </button>
              )}
            </div>
            <Input
              id="new-category"
              placeholder="Category name"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              error={errors.category}
              fullWidth
            />
          </div>
        ) : (
          <Select
            id="category"
            label="Category"
            options={categoryOptions}
            value={category}
            onChange={handleCategoryChange}
            error={errors.category}
            fullWidth
          />
        )}
      </div>
      
      <Input
        id="dueDate"
        type="date"
        label="Due Date"
        value={dueDate}
        min={new Date().toISOString().split('T')[0]}
        onChange={(e) => setDueDate(e.target.value)}
        icon={<Calendar size={18} />}
        fullWidth
      />
      
      <div className="flex justify-end space-x-3 pt-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="primary" type="submit">
          {editTask ? 'Update Task' : 'Add Task'}
        </Button>
      </div>
    </form>
  );
};

export default TaskForm;