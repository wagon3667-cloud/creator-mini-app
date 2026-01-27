import { create } from 'zustand';
import type { User } from '../types';
import { mockUser } from '../utils/mockData';

interface UserState {
  user: User;
  setUser: (user: User) => void;
  updateSubscription: (tier: 'free' | 'premium' | 'vip', endDate?: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: mockUser,
  setUser: (user) => set({ user }),
  updateSubscription: (tier, endDate) =>
    set((state) => ({
      user: { ...state.user, subscriptionTier: tier, subscriptionEndDate: endDate },
    })),
}));
