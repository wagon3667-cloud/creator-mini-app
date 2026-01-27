import { Lock, Crown } from 'lucide-react';
import { useUserStore } from '../store/userStore';

interface LockOverlayProps {
  accessTier: 'free' | 'premium' | 'vip';
  onUpgrade: () => void;
}

export const LockOverlay = ({ accessTier, onUpgrade }: LockOverlayProps) => {
  const { user } = useUserStore();

  const getTierInfo = () => {
    switch (accessTier) {
      case 'vip':
        return {
          title: 'VIP контент',
          description: 'Доступно только для VIP подписчиков',
          color: 'bg-yellow-500',
          buttonColor: 'bg-yellow-500 hover:bg-yellow-600'
        };
      case 'premium':
        return {
          title: 'Premium контент',
          description: 'Доступно для Premium и VIP подписчиков',
          color: 'bg-purple-500',
          buttonColor: 'bg-purple-500 hover:bg-purple-600'
        };
      default:
        return {
          title: 'Контент недоступен',
          description: 'Ошибка доступа',
          color: 'bg-gray-500',
          buttonColor: 'bg-gray-500 hover:bg-gray-600'
        };
    }
  };

  const tierInfo = getTierInfo();
  const canAccess = user.subscriptionTier === accessTier || 
                   (user.subscriptionTier === 'vip' && accessTier === 'premium');

  if (canAccess) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-sm w-full text-center">
        <div className={`w-16 h-16 ${tierInfo.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
          <Lock className="w-8 h-8 text-white" />
        </div>
        
        <Crown className={`w-12 h-12 mx-auto mb-4 ${
          accessTier === 'vip' ? 'text-yellow-500' : 
          accessTier === 'premium' ? 'text-purple-500' : 
          'text-gray-500'
        }`} />
        
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {tierInfo.title}
        </h3>
        
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {tierInfo.description}
        </p>
        
        <button
          onClick={onUpgrade}
          className={`w-full ${tierInfo.buttonColor} text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200`}
        >
          {accessTier === 'vip' ? 'Оформить VIP' : 'Оформить Premium'}
        </button>
        
        <button
          onClick={() => window.history.back()}
          className="w-full mt-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-3 px-6 rounded-xl transition-colors duration-200"
        >
          Назад
        </button>
      </div>
    </div>
  );
};
