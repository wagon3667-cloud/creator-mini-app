import { useParams, useNavigate } from 'react-router-dom';
import { Container } from '../components/Layout/Container';
import { LockOverlay } from '../components/LockOverlay';
import { useContentStore } from '../store/contentStore';
import { useUserStore } from '../store/userStore';
import { ArrowLeft, Play, FileText, Image, Music, Lock } from 'lucide-react';

export const ContentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { content } = useContentStore();
  const { user } = useUserStore();

  const contentItem = content.find(item => item.id === parseInt(id || '0'));
  
  if (!contentItem) {
    return (
      <Container>
        <div className="text-center py-12">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Материал не найден
          </h2>
          <button
            onClick={() => navigate('/content')}
            className="btn-primary"
          >
            Вернуться к материалам
          </button>
        </div>
      </Container>
    );
  }

  const canAccess = contentItem.accessTier === 'free' || 
                   user.subscriptionTier === contentItem.accessTier ||
                   user.subscriptionTier === 'vip';

  const getMediaIcon = () => {
    switch (contentItem.mediaType) {
      case 'video':
        return <Play className="w-6 h-6" />;
      case 'text':
        return <FileText className="w-6 h-6" />;
      case 'image':
        return <Image className="w-6 h-6" />;
      case 'audio':
        return <Music className="w-6 h-6" />;
      default:
        return <FileText className="w-6 h-6" />;
    }
  };

  const getTierColor = () => {
    switch (contentItem.accessTier) {
      case 'vip':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'premium':
        return 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200';
      default:
        return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
    }
  };

  const handleUpgrade = () => {
    navigate('/subscription');
  };

  return (
    <>
      <Container>
        <div className="space-y-6">
          {/* Header */}
          <button
            onClick={() => navigate('/content')}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Назад к материалам</span>
          </button>

          {/* Content Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {contentItem.title}
              </h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium flex-shrink-0 ${getTierColor()}`}>
                {contentItem.accessTier.toUpperCase()}
              </span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                {getMediaIcon()}
                <span>{contentItem.mediaType}</span>
              </div>
              <span>•</span>
              <span>{new Date(contentItem.createdAt).toLocaleDateString('ru-RU')}</span>
            </div>
          </div>

          {/* Thumbnail/Media Preview */}
          {contentItem.thumbnail ? (
            <div className="relative">
              <img
                src={contentItem.thumbnail}
                alt={contentItem.title}
                className="w-full h-48 object-cover rounded-xl"
              />
              {!canAccess && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl flex items-center justify-center">
                  <Lock className="w-12 h-12 text-white" />
                </div>
              )}
            </div>
          ) : (
            <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center">
              {getMediaIcon()}
            </div>
          )}

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              Описание
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {contentItem.description}
            </p>
          </div>

          {/* Content */}
          {canAccess ? (
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Содержание материала
              </h2>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                {contentItem.mediaType === 'text' ? (
                  <div className="space-y-4 text-gray-700 dark:text-gray-300">
                    <p>
                      Это демонстрационная версия контента. В реальном приложении здесь будет 
                      полный текст материала, изображения, видео и другие медиа-файлы.
                    </p>
                    <p>
                      Материалы могут включать:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Подробные текстовые инструкции</li>
                      <li>Видео-уроки с демонстрацией</li>
                      <li>Интерактивные примеры</li>
                      <li>Файлы для скачивания</li>
                      <li>Ссылки на дополнительные ресурсы</li>
                    </ul>
                    <p>
                      Доступ к этому материалу предоставляется в рамках вашей подписки 
                      {contentItem.accessTier === 'premium' ? ' Premium' : ' VIP'}.
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">
                      {contentItem.mediaType === 'video' ? '🎥' :
                       contentItem.mediaType === 'audio' ? '🎵' : '🖼️'}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {contentItem.mediaType === 'video' ? 'Видеоплеер будет здесь' :
                       contentItem.mediaType === 'audio' ? 'Аудиоплеер будет здесь' :
                       'Галерея изображений будет здесь'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="card p-6 text-center">
              <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Этот материал закрыт
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Для доступа к этому материалу требуется подписка {contentItem.accessTier === 'premium' ? 'Premium' : 'VIP'}
              </p>
              <button
                onClick={handleUpgrade}
                className="btn-primary"
              >
                Оформить подписку
              </button>
            </div>
          )}
        </div>
      </Container>

      {!canAccess && (
        <LockOverlay
          accessTier={contentItem.accessTier}
          onUpgrade={handleUpgrade}
        />
      )}
    </>
  );
};
