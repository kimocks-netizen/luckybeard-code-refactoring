import { httpClient } from '../../../shared/api/httpClient';
import { Recommendation } from '../types/recommendation';

export const getRecommendations = (
  productId: string,
  category: string
): Promise<Recommendation[]> => {
  return httpClient.get<Recommendation[]>(
    `/recommendations?productId=${productId}&category=${category}`
  );
};