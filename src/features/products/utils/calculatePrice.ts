import { Product } from '../types/product';

export const calculatePrice = (
  product: Product,
  discount: number
): number => {
  const basePrice = product.salePrice ?? product.price;
  return basePrice - basePrice * discount;
};