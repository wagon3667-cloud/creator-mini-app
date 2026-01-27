import type { ContentItem, SubscriptionPlan, Payment, User } from '../types';

export const mockUser: User = {
  id: 1,
  telegramId: 123456789,
  username: 'demo_user',
  firstName: 'Иван',
  lastName: 'Иванов',
  subscriptionTier: 'free',
};

export const mockContent: ContentItem[] = [
  {
    id: 1,
    title: 'Бесплатный туториал по React',
    description: 'Основы React для начинающих - полный гайд',
    mediaType: 'video',
    thumbnail: 'https://via.placeholder.com/300x200/0088cc/ffffff?text=React+Tutorial',
    accessTier: 'free',
    createdAt: '2025-01-05',
    locked: false,
  },
  {
    id: 2,
    title: 'Продвинутые хуки React',
    description: 'Глубокое погружение в useEffect, useMemo, useCallback',
    mediaType: 'video',
    thumbnail: 'https://via.placeholder.com/300x200/64b5f6/ffffff?text=Advanced+Hooks',
    accessTier: 'premium',
    createdAt: '2025-01-06',
    locked: true,
  },
  {
    id: 3,
    title: 'Архитектура React приложений',
    description: 'Best practices для структурирования больших проектов',
    mediaType: 'text',
    accessTier: 'premium',
    createdAt: '2025-01-07',
    locked: true,
  },
  {
    id: 4,
    title: 'VIP консультация: Code Review',
    description: 'Личный разбор твоего проекта (1 час)',
    mediaType: 'video',
    thumbnail: 'https://via.placeholder.com/300x200/ffd700/000000?text=VIP+Session',
    accessTier: 'vip',
    createdAt: '2025-01-08',
    locked: true,
  },
  {
    id: 5,
    title: 'Бесплатный чек-лист для React разработчика',
    description: '50 пунктов которые должен знать каждый',
    mediaType: 'text',
    accessTier: 'free',
    createdAt: '2025-01-04',
    locked: false,
  },
];

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tier: 'free',
    price: 0,
    currency: '₽',
    features: [
      'Общедоступный контент',
      'Анонсы новинок',
      'Базовые туториалы',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tier: 'premium',
    price: 500,
    currency: '₽',
    features: [
      'Весь контент Free',
      'Эксклюзивные уроки',
      'Ранний доступ к материалам',
      'Закрытый Telegram-канал',
    ],
    popular: true,
  },
  {
    id: 'vip',
    name: 'VIP',
    tier: 'vip',
    price: 2000,
    currency: '₽',
    features: [
      'Весь контент Premium',
      'Личные консультации (1 час/месяц)',
      'Code review твоих проектов',
      'Приоритетная поддержка',
      'Закрытый VIP-чат',
    ],
  },
];

export const mockPayments: Payment[] = [
  {
    id: 1,
    amount: 500,
    date: '2024-12-09',
    status: 'success',
    plan: 'Premium',
  },
  {
    id: 2,
    amount: 500,
    date: '2024-11-09',
    status: 'success',
    plan: 'Premium',
  },
];
