import { httpClient } from '../../../shared/api/httpClient';
import { Product } from '../types/product';

export const getProduct = (
  productId: string,
  quantity: number
): Promise<Product> => {
  return httpClient.get<Product>(
    `/products/${productId}?quantity=${quantity}`
  );
};