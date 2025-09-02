import React, { forwardRef } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
  label?: string;
  options: SelectOption[];
  error?: string;
  fullWidth?: boolean;
  onChange?: (value: string) => void;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, fullWidth = false, className = '', onChange, ...props }, ref) => {
    // Base classes
    const baseSelectClasses = 'block rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm';
    
    // State classes
    const stateClasses = {
      error: 'border-red-300 text-red-900 focus:ring-red-500 focus:border-red-500',
      normal: 'border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white',
      fullWidth: 'w-full',
    };
    
    // Combine classes
    const selectClasses = [
      baseSelectClasses,
      error ? stateClasses.error : stateClasses.normal,
      fullWidth ? stateClasses.fullWidth : '',
      className,
    ].join(' ');
    
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      if (onChange) {
        onChange(e.target.value);
      }
    };
    
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {label}
          </label>
        )}
        <select 
          ref={ref} 
          className={selectClasses} 
          onChange={handleChange} 
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;