import { useEffect, useState } from 'react';
import { Product } from '../types/product';
import { getProduct } from '../api/productApi';

export const useProduct = (
  productId: string,
  quantity: number
) => {
  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState('');

  useEffect(() => {
    if (!productId) return;

    setLoading(true);
    setError('');

    getProduct(productId, quantity)
      .then((data) => {
        setProduct(data);
      })
      .catch(() => {
        setError('Could not load product');
      })
      .finally(() => {
        setLoading(false);
      });

  }, [productId, quantity]);

  return {
    product,
    loading,
    error
  };
};