import React from 'react';
import { Grid, List, Filter, SortAsc } from 'lucide-react';
import { FileItem, ViewMode, SortBy, FilterBy } from '../../types';
import FileCard from './FileCard';

interface FileGridProps {
  files: FileItem[];
  viewMode: ViewMode;
  sortBy: SortBy;
  filterBy: FilterBy;
  onViewModeChange: (mode: ViewMode) => void;
  onSortChange: (sort: SortBy) => void;
  onFilterChange: (filter: FilterBy) => void;
  onFileAction: (action: string, fileId: string) => void;
}

const FileGrid: React.FC<FileGridProps> = ({
  files,
  viewMode,
  sortBy,
  filterBy,
  onViewModeChange,
  onSortChange,
  onFilterChange,
  onFileAction
}) => {
  const sortOptions = [
    { value: 'name' as SortBy, label: 'Name' },
    { value: 'date' as SortBy, label: 'Date' },
    { value: 'size' as SortBy, label: 'Size' },
    { value: 'type' as SortBy, label: 'Type' }
  ];

  const filterOptions = [
    { value: 'all' as FilterBy, label: 'All files' },
    { value: 'documents' as FilterBy, label: 'Documents' },
    { value: 'images' as FilterBy, label: 'Images' },
    { value: 'videos' as FilterBy, label: 'Videos' },
    { value: 'folders' as FilterBy, label: 'Folders' }
  ];

  return (
    <div className="flex-1 p-6">
      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'grid'
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                viewMode === 'list'
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select
              value={filterBy}
              onChange={(e) => onFilterChange(e.target.value as FilterBy)}
              className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {filterOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <SortAsc className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortBy)}
              className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          {files.length} items
        </div>
      </div>

      {/* File Grid */}
      {files.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <Grid className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No files found
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
            Upload some files or create folders to get started with organizing your content.
          </p>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4'
            : 'space-y-2'
        }>
          {files.map((file) => (
            <FileCard
              key={file.id}
              file={file}
              onDelete={(id) => onFileAction('delete', id)}
              onDownload={(id) => onFileAction('download', id)}
              onToggleStar={(id) => onFileAction('star', id)}
              onShare={(id) => onFileAction('share', id)}
              onPreview={(id) => onFileAction('preview', id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FileGrid;