import Image from 'next/image';
import { Product } from '../types/product';

interface ProductGalleryProps {
  product: Product;
  selectedImage: string;
  onImageSelect: (image: string) => void;
}

export const ProductGallery = ({
  product,
  selectedImage,
  onImageSelect
}: ProductGalleryProps) => {
  return (
    <section style={{ width: '50%' }}>
      <div>
        <img
          src={selectedImage}
          alt={product.name}
          width={600}
          height={600}
        />
      </div>

      <div
        style={{
          display: 'flex',
          gap: 8,
          marginTop: 16
        }}
      >
        {product.images.map((image) => (
          <button
            key={image}
            onClick={() => onImageSelect(image)}
            style={{
              border:
                image === selectedImage
                  ? '2px solid black'
                  : '1px solid #ccc'
            }}
          >
            <Image
              src={image}
              alt=""
              width={80}
              height={80}
            />
          </button>
        ))}
      </div>
    </section>
  );
};