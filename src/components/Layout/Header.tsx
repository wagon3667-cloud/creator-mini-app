import { User, Crown } from 'lucide-react';
import { useUserStore } from '../../store/userStore';

export const Header = () => {
  const { user } = useUserStore();

  const getTierIcon = () => {
    switch (user.subscriptionTier) {
      case 'vip':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'premium':
        return <Crown className="w-4 h-4 text-purple-500" />;
      default:
        return <User className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTierColor = () => {
    switch (user.subscriptionTier) {
      case 'vip':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'premium':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200';
      default:
        return 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-telegram-bg rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900 dark:text-white">
                {user.firstName} {user.lastName}
              </h1>
              <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getTierColor()}`}>
                {getTierIcon()}
                <span>{user.subscriptionTier.toUpperCase()}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="text-right">
              <p className="text-xs text-gray-500 dark:text-gray-400">Баланс</p>
              <p className="font-semibold text-gray-900 dark:text-white">0 ₽</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
