import { Product } from '../types/product';
import { CartItem } from '../types/cart';

export const storage = {
  // Cart operations
  getCart: (): CartItem[] => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  },

  setCart: (cart: CartItem[]): void => {
    localStorage.setItem('cart', JSON.stringify(cart));
  },

  // Recently viewed operations
  getRecentlyViewed: (): Product[] => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  },

  setRecentlyViewed: (products: Product[]): void => {
    localStorage.setItem('recentlyViewed', JSON.stringify(products));
  },

  // Wishlist operations
  getWishlist: (): string[] => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  },

  setWishlist: (productIds: string[]): void => {
    localStorage.setItem('wishlist', JSON.stringify(productIds));
  },

  // Auth token
  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  setToken: (token: string): void => {
    localStorage.setItem('token', token);
  },

  removeToken: (): void => {
    localStorage.removeItem('token');
  }
};
