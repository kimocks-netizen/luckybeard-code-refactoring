import { useEffect, useState } from 'react';
import { Review } from '../types/review';
import { getReviews } from '../api/reviewApi';

export const useReviews = (
  productId: string,
  sortBy: string
) => {
  const [reviews, setReviews] =
    useState<Review[]>([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    if (!productId) return;

    setLoading(true);

    getReviews(productId, sortBy)
      .then(setReviews)
      .catch(() => {
        setReviews([]);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [productId, sortBy]);

  return {
    reviews,
    loading
  };
};