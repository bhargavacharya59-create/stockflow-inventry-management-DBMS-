import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="d-flex w-100 vh-100 overflow-hidden bg-light">
      {/* Overlay backdrop for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div 
          className="sidebar-overlay d-lg-none" 
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Panel */}
      <div className="d-flex flex-column flex-grow-1 h-100 overflow-auto">
        {/* Top Navbar */}
        <Navbar onToggleSidebar={toggleSidebar} />

        {/* Dynamic Route Content */}
        <main className="p-4 flex-grow-1 bg-light">
          <div className="container-fluid">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
