import { useEffect, useState } from 'react';
import { Product } from '../types/product';
import { storage } from '../utils/storage';

export const useRecentlyViewed = (currentProduct?: Product) => {
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  // Load from storage on mount
  useEffect(() => {
    const saved = storage.getRecentlyViewed();
    setRecentlyViewed(saved);
  }, []);

  // Update when current product changes
  useEffect(() => {
    if (!currentProduct) return;

    setRecentlyViewed((previous) => {
      const filtered = previous.filter((item) => item.id !== currentProduct.id);
      const next = [currentProduct, ...filtered].slice(0, 5);

      storage.setRecentlyViewed(next);

      return next;
    });
  }, [currentProduct]);

  return {
    recentlyViewed
  };
};
