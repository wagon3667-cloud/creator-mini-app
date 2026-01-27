import type { ContentItem } from '../types';
import { Lock, Play, FileText, Image, Music } from 'lucide-react';
import { useUserStore } from '../store/userStore';

interface ContentCardProps {
  content: ContentItem;
  onClick: () => void;
}

export const ContentCard = ({ content, onClick }: ContentCardProps) => {
  const { user } = useUserStore();

  const getMediaIcon = () => {
    switch (content.mediaType) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'text':
        return <FileText className="w-4 h-4" />;
      case 'image':
        return <Image className="w-4 h-4" />;
      case 'audio':
        return <Music className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const isLocked = content.locked || content.accessTier !== 'free' && user.subscriptionTier !== content.accessTier;

  const getTierColor = () => {
    switch (content.accessTier) {
      case 'vip':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'premium':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200';
      default:
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
    }
  };

  return (
    <div
      onClick={onClick}
      className="card p-4 cursor-pointer hover:shadow-md transition-shadow duration-200 relative"
    >
      {isLocked && (
        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl flex items-center justify-center z-10">
          <Lock className="w-8 h-8 text-white" />
        </div>
      )}
      
      <div className="flex space-x-4">
        {content.thumbnail ? (
          <img
            src={content.thumbnail}
            alt={content.title}
            className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
            {getMediaIcon()}
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">
              {content.title}
            </h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0 ${getTierColor()}`}>
              {content.accessTier.toUpperCase()}
            </span>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
            {content.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
              {getMediaIcon()}
              <span>{content.mediaType}</span>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {new Date(content.createdAt).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
