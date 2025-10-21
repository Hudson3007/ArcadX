import React from 'react';
import { CheckCircleIcon, ExclamationCircleIcon } from './Icons';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string | null;
  isValid?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ label, id, className = '', error, isValid, ...props }) => {
  const baseClasses = 'w-full p-4 bg-light-card dark:bg-dark-card border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors';
  const normalClasses = 'border-gray-300 dark:border-gray-600 focus:ring-primary focus:border-primary';
  const errorClasses = 'border-red-500 dark:border-red-500 focus:ring-red-500 focus:border-red-500';
  const validClasses = 'border-green-500 dark:border-green-500 focus:ring-green-500 focus:border-green-500';
  
  const getBorderClass = () => {
    if (error) return errorClasses;
    if (isValid) return validClasses;
    return normalClasses;
  };

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-left text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className={`${baseClasses} ${getBorderClass()} ${className}`}
          {...props}
        />
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            {isValid && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
            {error && <ExclamationCircleIcon className="w-5 h-5 text-red-500" />}
        </div>
      </div>
      {error && <p className="mt-1 text-sm text-red-500 text-left">{error}</p>}
    </div>
  );
};

export default InputField;