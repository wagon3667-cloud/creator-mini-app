import { create } from 'zustand';
import type { ContentItem } from '../types';
import { mockContent } from '../utils/mockData';

interface ContentState {
  content: ContentItem[];
  filterTier: 'all' | 'free' | 'premium' | 'vip';
  setFilterTier: (tier: 'all' | 'free' | 'premium' | 'vip') => void;
  getFilteredContent: () => ContentItem[];
}

export const useContentStore = create<ContentState>((set, get) => ({
  content: mockContent,
  filterTier: 'all',
  setFilterTier: (tier) => set({ filterTier: tier }),
  getFilteredContent: () => {
    const { content, filterTier } = get();
    if (filterTier === 'all') return content;
    return content.filter((item) => item.accessTier === filterTier);
  },
}));
