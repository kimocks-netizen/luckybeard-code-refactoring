import { useEffect, useState } from 'react';
import { CartItem } from '../types/cart';
import { storage } from '../utils/storage';

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const saved = storage.getCart();
    setCart(saved);
  }, []);

  useEffect(() => {
    storage.setCart(cart);
  }, [cart]);

  const addToCart = (item: CartItem) => {
    setCart((previous) => [...previous, item]);
  };

  const removeFromCart = (productId: string) => {
    setCart((previous) =>
      previous.filter((item) => item.productId !== productId)
    );
  };

  return {
    cart,
    addToCart,
    removeFromCart
  };
};