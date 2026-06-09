import { Product } from '../types/product';

interface ProductPricingProps {
  product: Product;
  finalPrice: number;
}

export const ProductPricing = ({
  product,
  finalPrice
}: ProductPricingProps) => {
  return (
    <>
      <div style={{ marginTop: 24 }}>
        {product.salePrice ? (
          <>
            <p
              style={{
                textDecoration:
                  'line-through'
              }}
            >
              {product.currency}
              {' '}
              {product.price.toFixed(2)}
            </p>

            <p
              style={{
                fontSize: 28
              }}
            >
              {product.currency}
              {' '}
              {finalPrice.toFixed(2)}
            </p>
          </>
        ) : (
          <p
            style={{
              fontSize: 28
            }}
          >
            {product.currency}
            {' '}
            {finalPrice.toFixed(2)}
          </p>
        )}
      </div>

      <p>
        {product.stock > 0
          ? `${product.stock} in stock`
          : 'Out of stock'}
      </p>
    </>
  );
};