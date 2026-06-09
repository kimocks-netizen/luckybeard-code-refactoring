import { httpClient } from '../../../shared/api/httpClient';

export const addToWishlist = (
  productId: string
) => {
  return httpClient.post('/wishlist', {
    productId,
  });
};

export const removeFromWishlist = (
  productId: string
) => {
  return httpClient.delete(
    `/wishlist/${productId}`
  );
};