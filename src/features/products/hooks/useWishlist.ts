import { useState } from 'react';
import { addToWishlist,removeFromWishlist} from '../api/wishlistApi';

export const useWishlist = (
  productId?: string
) => {

  const [isWishlisted,
    setIsWishlisted] =
    useState(false);

  const toggleWishlist =
    async () => {

      if (!productId) return;

      try {

        if (isWishlisted) {

          await removeFromWishlist(
            productId
          );

        } else {

          await addToWishlist(
            productId
          );

        }

        setIsWishlisted(
          !isWishlisted
        );

      } catch {

        console.error(
          'Wishlist update failed'
        );

      }
    };

  return {
    isWishlisted,
    toggleWishlist
  };
};