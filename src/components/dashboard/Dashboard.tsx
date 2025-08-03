import React, { useState, useMemo } from 'react';
import { FileItem, ViewMode, SortBy, FilterBy } from '../../types';
import FileGrid from '../files/FileGrid';
import { TrendingUp, Users, HardDrive, Clock, Star, Folder, Image, FileText } from 'lucide-react';

interface DashboardProps {
  activeView: string;
  searchQuery: string;
}

const Dashboard: React.FC<DashboardProps> = ({ activeView, searchQuery }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('date');
  const [filterBy, setFilterBy] = useState<FilterBy>('all');

  // Mock data
  const allFiles: FileItem[] = [
    {
      id: '1',
      name: 'Project Presentation.pptx',
      type: 'file',
      size: 2500000,
      mimeType: 'application/vnd.ms-powerpoint',
      createdAt: new Date('2024-01-15'),
      modifiedAt: new Date('2024-01-15'),
      owner: 'current-user',
      isShared: true,
      isStarred: true,
      path: '/documents'
    },
    {
      id: '2',
      name: 'Vacation Photos',
      type: 'folder',
      createdAt: new Date('2024-01-10'),
      modifiedAt: new Date('2024-01-14'),
      owner: 'current-user',
      isShared: false,
      isStarred: false,
      path: '/photos'
    },
    {
      id: '3',
      name: 'Budget Report.xlsx',
      type: 'file',
      size: 890000,
      mimeType: 'application/vnd.ms-excel',
      createdAt: new Date('2024-01-12'),
      modifiedAt: new Date('2024-01-13'),
      owner: 'current-user',
      isShared: false,
      isStarred: false,
      path: '/documents'
    },
    {
      id: '4',
      name: 'Team Meeting.mp4',
      type: 'file',
      size: 15000000,
      mimeType: 'video/mp4',
      createdAt: new Date('2024-01-08'),
      modifiedAt: new Date('2024-01-08'),
      owner: 'current-user',
      isShared: true,
      isStarred: false,
      path: '/videos'
    }
  ];

  const filteredFiles = useMemo(() => {
    let filtered = allFiles;

    // Apply view filter
    if (activeView === 'starred') {
      filtered = filtered.filter(file => file.isStarred);
    } else if (activeView === 'shared') {
      filtered = filtered.filter(file => file.isShared);
    } else if (activeView === 'recent') {
      filtered = filtered.filter(file => {
        const daysDiff = (new Date().getTime() - file.modifiedAt.getTime()) / (1000 * 3600 * 24);
        return daysDiff <= 7;
      });
    }

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(file =>
        file.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply type filter
    if (filterBy !== 'all') {
      if (filterBy === 'folders') {
        filtered = filtered.filter(file => file.type === 'folder');
      } else if (filterBy === 'documents') {
        filtered = filtered.filter(file => 
          file.mimeType?.includes('document') || 
          file.mimeType?.includes('pdf') ||
          file.mimeType?.includes('excel') ||
          file.mimeType?.includes('powerpoint')
        );
      } else if (filterBy === 'images') {
        filtered = filtered.filter(file => file.mimeType?.startsWith('image/'));
      } else if (filterBy === 'videos') {
        filtered = filtered.filter(file => file.mimeType?.startsWith('video/'));
      }
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'date':
          return b.modifiedAt.getTime() - a.modifiedAt.getTime();
        case 'size':
          return (b.size || 0) - (a.size || 0);
        case 'type':
          return a.type.localeCompare(b.type);
        default:
          return 0;
      }
    });

    return filtered;
  }, [allFiles, activeView, searchQuery, filterBy, sortBy]);

  const handleFileAction = (action: string, fileId: string) => {
    console.log(`Action: ${action} on file: ${fileId}`);
    // Implement file actions here
  };

  const getViewTitle = () => {
    switch (activeView) {
      case 'dashboard': return 'Dashboard';
      case 'my-files': return 'My Files';
      case 'shared': return 'Shared with me';
      case 'starred': return 'Starred';
      case 'recent': return 'Recent';
      case 'trash': return 'Trash';
      default: return 'Files';
    }
  };

  const stats = [
    {
      label: 'Total Files',
      value: '1,234',
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900/30'
    },
    {
      label: 'Storage Used',
      value: '4.2 GB',
      icon: HardDrive,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900/30'
    },
    {
      label: 'Shared Files',
      value: '89',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900/30'
    },
    {
      label: 'Recent Activity',
      value: '12',
      icon: Clock,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900/30'
    }
  ];

  if (activeView === 'dashboard') {
    return (
      <div className="flex-1 p-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's what's happening with your files today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Files
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
                {filteredFiles.slice(0, 4).map((file) => (
                  <div key={file.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex-shrink-0">
                      {file.type === 'folder' ? (
                        <Folder className="w-8 h-8 text-blue-500" />
                      ) : file.mimeType?.startsWith('image/') ? (
                        <Image className="w-8 h-8 text-green-500" />
                      ) : (
                        <FileText className="w-8 h-8 text-orange-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {file.modifiedAt.toLocaleDateString()}
                      </p>
                    </div>
                    {file.isStarred && (
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Storage Overview
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Used</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">4.2 GB</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-500 h-3 rounded-full" style={{ width: '28%' }}></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">10.8 GB</span>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Documents</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">1.8 GB</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Images</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">1.2 GB</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">Videos</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">1.2 GB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {getViewTitle()}
        </h1>
      </div>
      
      <FileGrid
        files={filteredFiles}
        viewMode={viewMode}
        sortBy={sortBy}
        filterBy={filterBy}
        onViewModeChange={setViewMode}
        onSortChange={setSortBy}
        onFilterChange={setFilterBy}
        onFileAction={handleFileAction}
      />
    </div>
  );
};

export default Dashboard;