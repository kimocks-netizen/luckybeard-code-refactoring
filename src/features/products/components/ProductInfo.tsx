import { Product } from '../types/product';

interface ProductInfoProps {
  product: Product;
  stars: React.ReactNode;
}

export const ProductInfo = ({
  product,
  stars
}: ProductInfoProps) => {
  return (
    <>
      <p>{product.category}</p>

      <h1>{product.name}</h1>

      <p>SKU: {product.sku}</p>

      <div>
        {stars}
        <span>
          ({product.reviewCount} reviews)
        </span>
      </div>

      <div style={{ marginTop: 24 }}>
        <p>Tags:</p>

        {product.tags.map((tag) => (
          <span
            key={tag}
            style={{
              marginRight: 8
            }}
          >
            #{tag}
          </span>
        ))}
      </div>
    </>
  );
};