import { Container } from '../components/Layout/Container';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { subscriptionPlans } from '../utils/mockData';
import { useUserStore } from '../store/userStore';
import { useTelegramWebApp } from '../utils/telegram';

export const Subscription = () => {
  const { user, updateSubscription } = useUserStore();
  const { showPopup, vibrate } = useTelegramWebApp();

  const handlePlanSelect = (plan: typeof subscriptionPlans[0]) => {
    if (plan.tier === user.subscriptionTier) {
      showPopup('У вас уже этот тариф!');
      return;
    }

    if (plan.tier === 'free') {
      updateSubscription('free');
      showPopup('Вы переключились на бесплатный тариф');
      return;
    }

    vibrate('medium');
    showPopup(`Оформление подписки ${plan.name} на ${plan.price} ${plan.currency}/мес`);
    
    // Имитация успешной оплаты
    setTimeout(() => {
      updateSubscription(plan.tier, new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString());
      showPopup(`Подписка ${plan.name} успешно оформлена!`);
    }, 2000);
  };

  return (
    <Container>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Выберите тариф
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Получите доступ к эксклюзивным материалам
          </p>
        </div>

        {/* Current Plan Info */}
        <div className="card p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                Текущий тариф
              </p>
              <p className="text-lg font-bold text-blue-900 dark:text-blue-100">
                {user.subscriptionTier.toUpperCase()}
              </p>
            </div>
            {user.subscriptionEndDate && (
              <div className="text-right">
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  Действует до
                </p>
                <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                  {new Date(user.subscriptionEndDate).toLocaleDateString('ru-RU')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Subscription Plans */}
        <div className="space-y-4">
          {subscriptionPlans.map((plan) => (
            <SubscriptionCard
              key={plan.id}
              plan={plan}
              onSelect={() => handlePlanSelect(plan)}
              isCurrentPlan={plan.tier === user.subscriptionTier}
            />
          ))}
        </div>

        {/* Benefits */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Почему выбирают нас?
          </h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Ежедневные обновления
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Новые материалы каждый день
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Отмена в любой момент
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Без скрытых платежей и комиссий
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                ✓
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Поддержка 24/7
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Помощь в любое время дня и ночи
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};
