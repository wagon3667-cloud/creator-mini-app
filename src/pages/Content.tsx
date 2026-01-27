import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from '../components/Layout/Container';
import { ContentCard } from '../components/ContentCard';
import { useContentStore } from '../store/contentStore';
import { Filter } from 'lucide-react';

export const Content = () => {
  const navigate = useNavigate();
  const { content, filterTier, setFilterTier } = useContentStore();
  const [showFilters, setShowFilters] = useState(false);

  const handleContentClick = (contentId: number) => {
    navigate(`/content/${contentId}`);
  };

  const filteredContent = filterTier === 'all' 
    ? content 
    : content.filter(item => item.accessTier === filterTier);

  const filterOptions = [
    { value: 'all', label: 'Все материалы' },
    { value: 'free', label: 'Бесплатные' },
    { value: 'premium', label: 'Premium' },
    { value: 'vip', label: 'VIP' },
  ];

  return (
    <Container>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Все материалы
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {filteredContent.length} материалов доступно
          </p>
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 btn-secondary"
        >
          <Filter className="w-4 h-4" />
          <span>Фильтры</span>
        </button>

        {/* Filters */}
        {showFilters && (
          <div className="card p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-3">
              Фильтр по типу доступа
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilterTier(option.value as any)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterTier === option.value
                      ? 'bg-telegram-bg text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content Grid */}
        <div className="space-y-4">
          {filteredContent.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                📚
              </div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                Материалы не найдены
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Попробуйте изменить фильтры
              </p>
            </div>
          ) : (
            filteredContent.map((content) => (
              <ContentCard
                key={content.id}
                content={content}
                onClick={() => handleContentClick(content.id)}
              />
            ))
          )}
        </div>
      </div>
    </Container>
  );
};
