import React, { useState } from 'react';
import Sidebar from './shared/Sidebar';
import TopBar from './shared/TopBar';
import Dashboard from './dashboard/Dashboard';
import AdminPanel from './admin/AdminPanel';
import UploadModal from './shared/UploadModal';

const Layout: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpload = (files: FileList, uploadType: 'file' | 'folder') => {
    console.log('Upload:', files, uploadType);
    // Implement file upload logic here
  };

  const renderMainContent = () => {
    if (activeView.startsWith('admin')) {
      return <AdminPanel activeView={activeView} />;
    }
    
    return <Dashboard activeView={activeView} searchQuery={searchQuery} />;
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar
        activeView={activeView}
        onViewChange={setActiveView}
        isCollapsed={isCollapsed}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          onToggleSidebar={() => setIsCollapsed(!isCollapsed)}
          onUpload={() => setShowUploadModal(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <main className="flex-1 overflow-auto">
          {renderMainContent()}
        </main>
      </div>

      <UploadModal
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
      />
    </div>
  );
};

export default Layout;