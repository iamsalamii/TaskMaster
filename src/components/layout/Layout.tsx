import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { useAuth } from '../../contexts/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onChangePage: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onChangePage }) => {
  const { status } = useAuth();
  
  // Don't show layout for unauthenticated users
  if (status === 'unauthenticated') {
    return <>{children}</>;
  }
  
  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-800">
      <Header />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar currentPage={currentPage} onChangePage={onChangePage} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 lg:pb-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;