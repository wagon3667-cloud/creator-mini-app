import { Users, BookOpen, TrendingUp, Star } from 'lucide-react';

interface StatsBadgeProps {
  icon: 'users' | 'content' | 'growth' | 'rating';
  value: string | number;
  label: string;
  color?: 'blue' | 'green' | 'purple' | 'yellow';
}

export const StatsBadge = ({ icon, value, label, color = 'blue' }: StatsBadgeProps) => {
  const getIcon = () => {
    switch (icon) {
      case 'users':
        return <Users className="w-5 h-5" />;
      case 'content':
        return <BookOpen className="w-5 h-5" />;
      case 'growth':
        return <TrendingUp className="w-5 h-5" />;
      case 'rating':
        return <Star className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  const getColorClasses = () => {
    switch (color) {
      case 'blue':
        return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
      case 'green':
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'purple':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200';
      case 'yellow':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      default:
        return 'bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl ${getColorClasses()}`}>
      <div className="flex-shrink-0">
        {getIcon()}
      </div>
      <div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-sm opacity-80">{label}</div>
      </div>
    </div>
  );
};
