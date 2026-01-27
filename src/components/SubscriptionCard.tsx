import type { SubscriptionPlan } from '../types';
import { Crown, Check } from 'lucide-react';

interface SubscriptionCardProps {
  plan: SubscriptionPlan;
  onSelect: () => void;
  isCurrentPlan?: boolean;
}

export const SubscriptionCard = ({ plan, onSelect, isCurrentPlan = false }: SubscriptionCardProps) => {
  const getTierColor = () => {
    switch (plan.tier) {
      case 'vip':
        return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'premium':
        return 'border-purple-500 bg-purple-50 dark:bg-purple-900/20';
      default:
        return 'border-gray-300 dark:border-gray-600';
    }
  };

  const getButtonColor = () => {
    if (isCurrentPlan) {
      return 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed';
    }
    
    switch (plan.tier) {
      case 'vip':
        return 'bg-yellow-500 hover:bg-yellow-600 text-white';
      case 'premium':
        return 'bg-purple-500 hover:bg-purple-600 text-white';
      default:
        return 'bg-gray-500 hover:bg-gray-600 text-white';
    }
  };

  return (
    <div className={`card p-6 border-2 ${getTierColor()} ${plan.popular ? 'relative' : ''}`}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-telegram-bg text-white px-3 py-1 rounded-full text-xs font-semibold">
            ПОПУЛЯРНЫЙ
          </span>
        </div>
      )}
      
      <div className="text-center mb-6">
        <div className="flex justify-center items-center mb-2">
          <Crown className={`w-8 h-8 ${
            plan.tier === 'vip' ? 'text-yellow-500' : 
            plan.tier === 'premium' ? 'text-purple-500' : 
            'text-gray-500'
          }`} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
          {plan.name}
        </h3>
        <div className="flex items-baseline justify-center">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {plan.price}
          </span>
          <span className="text-gray-600 dark:text-gray-400 ml-1">
            {plan.currency}/мес
          </span>
        </div>
      </div>
      
      <ul className="space-y-3 mb-6">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span className="text-gray-700 dark:text-gray-300 text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>
      
      <button
        onClick={onSelect}
        disabled={isCurrentPlan}
        className={`w-full py-3 px-6 rounded-xl font-medium transition-colors duration-200 ${getButtonColor()}`}
      >
        {isCurrentPlan ? 'ТЕКУЩИЙ ТАРИФ' : plan.price === 0 ? 'БЕСПЛАТНО' : 'ОФОРМИТЬ'}
      </button>
    </div>
  );
};
