import React, { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, fullWidth = false, icon, iconPosition = 'left', className = '', ...props }, ref) => {
    // Base classes
    const baseInputClasses = 'block rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm';
    
    // State classes
    const stateClasses = {
      error: 'border-red-300 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500',
      normal: 'border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white',
      fullWidth: 'w-full',
      withIconLeft: 'pl-10',
      withIconRight: 'pr-10',
    };
    
    // Combine classes
    const inputClasses = [
      baseInputClasses,
      error ? stateClasses.error : stateClasses.normal,
      fullWidth ? stateClasses.fullWidth : '',
      icon && iconPosition === 'left' ? stateClasses.withIconLeft : '',
      icon && iconPosition === 'right' ? stateClasses.withIconRight : '',
      className,
    ].join(' ');
    
    return (
      <div className={fullWidth ? 'w-full' : ''}>
        {label && (
          <label htmlFor={props.id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && iconPosition === 'left' && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              {icon}
            </div>
          )}
          <input ref={ref} className={inputClasses} {...props} />
          {icon && iconPosition === 'right' && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
              {icon}
            </div>
          )}
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;