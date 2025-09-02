import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { TaskProvider } from './contexts/TaskContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { useAuth } from './contexts/AuthContext';
import Layout from './components/layout/Layout';
import AuthPage from './components/auth/AuthPage';
import Dashboard from './pages/Dashboard';
import TasksList from './components/tasks/TasksList';
import UpcomingTasks from './components/tasks/UpcomingTasks';
import Statistics from './pages/Statistics';

const AppContent: React.FC = () => {
  const { status } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  
  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600 dark:border-indigo-400"></div>
      </div>
    );
  }
  
  if (status === 'unauthenticated') {
    return <AuthPage />;
  }
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'tasks':
        return <TasksList />;
      case 'upcoming':
        return <UpcomingTasks />;
      case 'statistics':
        return <Statistics />;
      default:
        return <Dashboard />;
    }
  };
  
  return (
    <Layout currentPage={currentPage} onChangePage={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <TaskProvider>
          <AppContent />
        </TaskProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;