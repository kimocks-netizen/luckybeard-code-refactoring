// types/recentlyViewed.ts

import { Product } from './product';

export type RecentlyViewedItem =
  Pick<
    Product,
    'id' |
    'name' |
    'price' |
    'images'
  >;