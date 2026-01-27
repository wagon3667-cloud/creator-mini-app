export interface User {
  id: number;
  telegramId: number;
  username: string;
  firstName: string;
  lastName?: string;
  photoUrl?: string;
  subscriptionTier: 'free' | 'premium' | 'vip';
  subscriptionEndDate?: string;
}

export interface ContentItem {
  id: number;
  title: string;
  description: string;
  mediaType: 'text' | 'image' | 'video' | 'audio';
  thumbnail?: string;
  accessTier: 'free' | 'premium' | 'vip';
  createdAt: string;
  locked?: boolean;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: 'free' | 'premium' | 'vip';
  price: number;
  currency: string;
  features: string[];
  popular?: boolean;
}

export interface Payment {
  id: number;
  amount: number;
  date: string;
  status: 'success' | 'pending' | 'failed';
  plan: string;
}
