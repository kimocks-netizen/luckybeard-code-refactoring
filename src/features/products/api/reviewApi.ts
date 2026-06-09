import { httpClient } from '../../../shared/api/httpClient';
import { Review } from '../types/review';

export const getReviews = (
  productId: string,
  sortBy: string
): Promise<Review[]> => {
  return httpClient.get<Review[]>(
    `/products/${productId}/reviews?sort=${sortBy}`
  );
};