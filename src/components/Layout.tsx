import React, { useState } from 'react';
import { Sidebar } from './ui/Sidebar';
import { DashboardOverview } from './dashboard/DashboardOverview';
import { UserManagement } from './users/UserManagement';

export const Layout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'users':
        return <UserManagement />;
      case 'courses':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white mb-4">Course Management</h2>
            <p className="text-white/70">Course management interface coming soon...</p>
          </div>
        );
      case 'enrollments':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white mb-4">Enrollment Management</h2>
            <p className="text-white/70">Enrollment tracking interface coming soon...</p>
          </div>
        );
      case 'content':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white mb-4">Content Moderation</h2>
            <p className="text-white/70">Content moderation tools coming soon...</p>
          </div>
        );
      case 'notifications':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white mb-4">Notifications</h2>
            <p className="text-white/70">Notification management coming soon...</p>
          </div>
        );
      case 'audit':
        return (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold text-white mb-4">Audit Logs</h2>
            <p className="text-white/70">Audit log viewer coming soon...</p>
          </div>
        );
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 via-purple-400/10 to-pink-400/10"></div>
      <div className="relative flex h-screen">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};