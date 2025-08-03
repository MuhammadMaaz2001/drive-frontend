import React, { useState } from 'react';
import {
  File,
  Folder,
  Image,
  Video,
  FileText,
  Download,
  Trash2,
  Star,
  Share2,
  MoreVertical,
  Eye
} from 'lucide-react';
import { FileItem } from '../../types';

interface FileCardProps {
  file: FileItem;
  onDelete: (id: string) => void;
  onDownload: (id: string) => void;
  onToggleStar: (id: string) => void;
  onShare: (id: string) => void;
  onPreview: (id: string) => void;
}

const FileCard: React.FC<FileCardProps> = ({
  file,
  onDelete,
  onDownload,
  onToggleStar,
  onShare,
  onPreview
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const getFileIcon = () => {
    if (file.type === 'folder') {
      return <Folder className="w-8 h-8 text-blue-500" />;
    }

    const iconClass = "w-8 h-8";
    if (file.mimeType?.startsWith('image/')) {
      return <Image className={`${iconClass} text-green-500`} />;
    }
    if (file.mimeType?.startsWith('video/')) {
      return <Video className={`${iconClass} text-red-500`} />;
    }
    if (file.mimeType?.includes('pdf') || file.mimeType?.includes('document')) {
      return <FileText className={`${iconClass} text-orange-500`} />;
    }
    return <File className={`${iconClass} text-gray-500`} />;
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-200 group cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          {file.thumbnail ? (
            <img
              src={file.thumbnail}
              alt={file.name}
              className="w-10 h-10 rounded object-cover"
            />
          ) : (
            <div className="flex-shrink-0">
              {getFileIcon()}
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            {file.isStarred && (
              <Star className="w-4 h-4 text-yellow-500 fill-current" />
            )}
            {file.isShared && (
              <Share2 className="w-4 h-4 text-blue-500" />
            )}
          </div>
        </div>

        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
          >
            <MoreVertical className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1 z-10">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPreview(file.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDownload(file.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStar(file.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
              >
                <Star className={`w-4 h-4 ${file.isStarred ? 'text-yellow-500 fill-current' : ''}`} />
                <span>{file.isStarred ? 'Unstar' : 'Star'}</span>
              </button>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onShare(file.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
              
              <hr className="my-1 border-gray-200 dark:border-gray-600" />
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(file.id);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-medium text-gray-900 dark:text-white mb-1 truncate">
          {file.name}
        </h3>
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{formatDate(file.modifiedAt)}</span>
          {file.size && <span>{formatFileSize(file.size)}</span>}
        </div>
      </div>
    </div>
  );
};

export default FileCard;