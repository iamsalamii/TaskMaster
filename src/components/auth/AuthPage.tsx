import React, { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-indigo-950 flex flex-col justify-center items-center px-4 py-12">
      <div className="mb-8 flex flex-col items-center">
        <div className="flex items-center justify-center h-16 w-16 rounded-full bg-indigo-600/10 mb-4">
          <CheckSquare className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
        </div>
        <h1 className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">TaskMaster</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400 text-center max-w-md">
          A beautiful and intuitive task management application to boost your productivity
        </p>
      </div>
      
      {isLogin ? (
        <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
      ) : (
        <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
      )}
      
      <div className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>Demo version - all data is stored in your browser's local storage</p>
      </div>
    </div>
  );
};

export default AuthPage;