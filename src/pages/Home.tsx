import { useNavigate } from 'react-router-dom';
import { Container } from '../components/Layout/Container';
import { StatsBadge } from '../components/StatsBadge';
import { ContentCard } from '../components/ContentCard';
import { useContentStore } from '../store/contentStore';
import { useUserStore } from '../store/userStore';

export const Home = () => {
  const navigate = useNavigate();
  const { getFilteredContent } = useContentStore();
  const { user } = useUserStore();

  const recentContent = getFilteredContent().slice(0, 3);

  const handleContentClick = (contentId: number) => {
    navigate(`/content/${contentId}`);
  };

  return (
    <Container>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="text-center py-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Добро пожаловать, {user.firstName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Ваша персональная платформа для обучения и развития
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <StatsBadge
            icon="content"
            value={getFilteredContent().length}
            label="Материалов"
            color="blue"
          />
          <StatsBadge
            icon="users"
            value="1,234"
            label="Студентов"
            color="green"
          />
          <StatsBadge
            icon="growth"
            value="+23%"
            label="Рост"
            color="purple"
          />
          <StatsBadge
            icon="rating"
            value="4.8"
            label="Рейтинг"
            color="yellow"
          />
        </div>

        {/* Current Subscription */}
        <div className="card p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Ваша подписка
          </h2>
          <div className="flex items-center justify-between">
            <div>
              <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                user.subscriptionTier === 'vip' ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200' :
                user.subscriptionTier === 'premium' ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200' :
                'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
              }`}>
                <span>{user.subscriptionTier.toUpperCase()}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {user.subscriptionTier === 'free' 
                  ? 'Доступен только бесплатный контент' 
                  : 'Доступ ко всему контенту'}
              </p>
            </div>
            <button
              onClick={() => navigate('/subscription')}
              className="btn-primary text-sm px-4 py-2"
            >
              Улучшить
            </button>
          </div>
        </div>

        {/* Recent Content */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Последние материалы
            </h2>
            <button
              onClick={() => navigate('/content')}
              className="text-telegram-bg hover:text-blue-600 text-sm font-medium"
            >
              Все материалы →
            </button>
          </div>
          
          <div className="space-y-4">
            {recentContent.map((content) => (
              <ContentCard
                key={content.id}
                content={content}
                onClick={() => handleContentClick(content.id)}
              />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/content')}
            className="card p-4 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-2">
              📚
            </div>
            <div className="font-medium text-gray-900 dark:text-white">Все материалы</div>
          </button>
          
          <button
            onClick={() => navigate('/subscription')}
            className="card p-4 text-center hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-2">
              ⭐
            </div>
            <div className="font-medium text-gray-900 dark:text-white">Улучшить план</div>
          </button>
        </div>
      </div>
    </Container>
  );
};
