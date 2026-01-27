import { Container } from '../components/Layout/Container';
import { StatsBadge } from '../components/StatsBadge';
import { useUserStore } from '../store/userStore';
import { mockPayments } from '../utils/mockData';
import { Calendar, DollarSign, Settings, LogOut, User } from 'lucide-react';

export const Profile = () => {
  const { user } = useUserStore();

  const totalSpent = mockPayments
    .filter(p => p.status === 'success')
    .reduce((sum, p) => sum + p.amount, 0);

  const handleLogout = () => {
    // Имитация выхода
    window.location.reload();
  };

  return (
    <Container>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="text-center">
          <div className="w-20 h-20 bg-telegram-bg rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            @{user.username}
          </p>
          <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium mt-2 ${
            user.subscriptionTier === 'vip' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' :
            user.subscriptionTier === 'premium' ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200' :
            'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
          }`}>
            <span>{user.subscriptionTier.toUpperCase()}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <StatsBadge
            icon="content"
            value="12"
            label="Просмотрено"
            color="blue"
          />
          <StatsBadge
            icon="growth"
            value="3"
            label="Месяца с нами"
            color="green"
          />
        </div>

        {/* Subscription Info */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Информация о подписке
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Текущий тариф</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {user.subscriptionTier.toUpperCase()}
              </span>
            </div>
            {user.subscriptionEndDate && (
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Следующее списание</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {new Date(user.subscriptionEndDate).toLocaleDateString('ru-RU')}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Статус</span>
              <span className="font-medium text-green-600 dark:text-green-400">
                Активна
              </span>
            </div>
          </div>
        </div>

        {/* Payment History */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            История платежей
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">Всего потрачено</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                {totalSpent} ₽
              </span>
            </div>
            {mockPayments.map((payment) => (
              <div key={payment.id} className="flex justify-between items-center py-2">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${
                    payment.status === 'success' ? 'bg-green-500' :
                    payment.status === 'pending' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {payment.plan}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {new Date(payment.date).toLocaleDateString('ru-RU')}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900 dark:text-white">
                    {payment.amount} ₽
                  </p>
                  <p className={`text-xs ${
                    payment.status === 'success' ? 'text-green-600 dark:text-green-400' :
                    payment.status === 'pending' ? 'text-yellow-600 dark:text-yellow-400' :
                    'text-red-600 dark:text-red-400'
                  }`}>
                    {payment.status === 'success' ? 'Успешно' :
                     payment.status === 'pending' ? 'В обработке' :
                     'Ошибка'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-2">
          <button className="w-full card p-4 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3">
              <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                Настройки
              </span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
          
          <button className="w-full card p-4 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                Способы оплаты
              </span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
          
          <button className="w-full card p-4 flex items-center justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <span className="font-medium text-gray-900 dark:text-white">
                Календарь
              </span>
            </div>
            <span className="text-gray-400">→</span>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full card p-4 flex items-center justify-between hover:shadow-md transition-shadow text-red-600 dark:text-red-400"
          >
            <div className="flex items-center space-x-3">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">
                Выйти
              </span>
            </div>
            <span className="text-red-400">→</span>
          </button>
        </div>
      </div>
    </Container>
  );
};
