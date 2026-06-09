import { httpClient } from '../../../shared/api/httpClient';

export interface ProductViewPayload {
  productId: string;
  name: string;
  category: string;
  viewedAt: string;
}

export const sendProductView = (
  payload: ProductViewPayload
) => {
  return httpClient.post(
    '/analytics/product-view',
    payload
  );
};