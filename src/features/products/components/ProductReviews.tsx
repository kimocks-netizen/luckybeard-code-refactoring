import { Review } from '../types/review';

interface ProductReviewsProps {
  reviews: Review[];
  loading: boolean;
  stars: (rating: number) => React.ReactNode;
}

export const ProductReviews = ({
  reviews,
  loading,
  stars
}: ProductReviewsProps) => {
  return (
    <div>
      {loading && <p>Loading reviews...</p>}

      {!loading &&
        reviews.map((review) => (
          <article key={review.id} style={{ borderTop: '1px solid #ddd' }}>
            <h3>{review.author}</h3>
            {stars(review.rating)}
            <p>{review.body}</p>
            <small>{review.createdAt}</small>
          </article>
        ))}
    </div>
  );
};