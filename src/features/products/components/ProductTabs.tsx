import { Product } from '../types/product';
import { Review } from '../types/review';
import { ProductReviews } from './ProductReviews';

interface ProductTabsProps {
  product: Product;
  reviews: Review[];
  loadingReviews: boolean;
  sortReviewsBy: string;
  onSortReviewsChange: (value: string) => void;
  activeTab: string;
  onActiveTabChange: (value: string) => void;
  stars: (rating: number) => React.ReactNode;
}

export const ProductTabs = ({
  product,
  reviews,
  loadingReviews,
  sortReviewsBy,
  onSortReviewsChange,
  activeTab,
  onActiveTabChange,
  stars
}: ProductTabsProps) => {
  return (
    <section style={{ marginTop: 48 }}>
      <button onClick={() => onActiveTabChange('description')}>Description</button>
      <button onClick={() => onActiveTabChange('reviews')}>Reviews</button>
      <button onClick={() => onActiveTabChange('delivery')}>Delivery</button>

      {activeTab === 'description' && (
        <div>
          <h2>Description</h2>
          <p>{product.description}</p>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div>
          <h2>Reviews</h2>

          <label>
            Sort by
            <select
              value={sortReviewsBy}
              onChange={(event) => onSortReviewsChange(event.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </label>

          <ProductReviews
            reviews={reviews}
            loading={loadingReviews}
            stars={stars}
          />
        </div>
      )}

      {activeTab === 'delivery' && (
        <div>
          <h2>Delivery and returns</h2>
          <p>Delivery estimates are calculated based on stock availability and your postcode.</p>
        </div>
      )}
    </section>
  );
};