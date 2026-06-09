import { Product } from '../types/product';

interface RecentlyViewedProps {
  products: Product[];
}

export const RecentlyViewed = ({
  products
}: RecentlyViewedProps) => {
  return (
    <section style={{ marginTop: 48 }}>
      <h2>Recently viewed</h2>

      {products.map((item) => (
        <article key={item.id}>
          <h3>{item.name}</h3>
          <p>
            {item.currency} {item.price.toFixed(2)}
          </p>
        </article>
      ))}
    </section>
  );
};