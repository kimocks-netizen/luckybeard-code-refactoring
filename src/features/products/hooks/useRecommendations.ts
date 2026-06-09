import { useEffect, useState } from 'react';
import { Recommendation } from '../types/recommendation';
import { getRecommendations } from '../api/recommendationApi';

export const useRecommendations = (
  productId: string,
  category?: string
) => {
  const [recommendations,
    setRecommendations] =
    useState<Recommendation[]>([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    if (!productId) return;
    if (!category) return;

    setLoading(true);

    getRecommendations(
      productId,
      category
    )
      .then(setRecommendations)
      .catch(() => {
        setRecommendations([]);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [productId, category]);

  return {
    recommendations,
    loading
  };
};