 'use client';
import { useMemo, useState } from 'react';
import {
  ProductGallery,
  ProductInfo,
  ProductPricing,
  ProductActions,
  DeliveryEstimator,
  ProductTabs,
  Recommendations,
  RecentlyViewed
} from '../components';

import {
  useProduct,
  useReviews,
  useRecommendations,
  useDeliveryEstimate,
  useWishlist,
  useCart,
  useRecentlyViewed
} from '../hooks';

import { calculatePrice, renderStars } from '../utils';

import { LoadingState } from '@/shared/components/LoadingState';
import { ErrorState } from '@/shared/components/ErrorState';
import { EmptyState } from '@/shared/components/EmptyState';

interface ProductDetailPageProps {
  productId: string;
}

export default function ProductDetailPage({
  productId
}: ProductDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [postcode, setPostcode] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const [discount, setDiscount] = useState(0);
  const [sortReviewsBy, setSortReviewsBy] = useState('newest');
  const [activeTab, setActiveTab] = useState('description');

  const { product, loading, error } = useProduct(productId, quantity);

  const { reviews, loading: loadingReviews } =
    useReviews(productId, sortReviewsBy);

  const { recommendations, loading: loadingRecommendations } =
    useRecommendations(productId, product?.category);

  const { message: deliveryMessage } =
    useDeliveryEstimate(postcode, productId);

  const { isWishlisted, toggleWishlist } =
    useWishlist(product?.id);

  const { addToCart } = useCart();

  const { recentlyViewed } = useRecentlyViewed(product || undefined);

  // Set initial selected image when product loads
  if (product && !selectedImage) {
    setSelectedImage(product.images[0] ?? '');
  }

  const finalPrice = useMemo(() => {
    if (!product) return 0;

    return calculatePrice(product, discount);
  }, [product, discount]);

  const handleQuantityChange = (value: number) => {
    if (Number.isNaN(value) || value < 1) {
      setQuantity(1);
      return;
    }

    setQuantity(value);
  };

  const applyCoupon = () => {
    if (couponCode.trim().length === 0) {
      setCouponMessage('Enter a coupon code');
      return;
    }

    if (couponCode === 'WELCOME10') {
      setDiscount(0.1); // fixed: original code used 1, which means 100%
      setCouponMessage('Coupon applied');
      return;
    }

    if (couponCode === 'SAVE20') {
      setDiscount(0.2);
      setCouponMessage('Coupon applied');
      return;
    }

    setDiscount(0);
    setCouponMessage('Invalid coupon');
  };

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      productId: product.id,
      quantity,
      selectedImage
    });

    alert('Added to cart');
  };

  if (loading) {
    return <LoadingState message="Loading product..." />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }

  if (!product) {
    return <EmptyState message="No product found." />;
  }

  return (
    <main style={{ padding: 32 }}>
      <div style={{ display: 'flex', gap: 32 }}>
        <ProductGallery
          product={product}
          selectedImage={selectedImage}
          onImageSelect={setSelectedImage}
        />

        <section style={{ width: '50%' }}>
          <ProductInfo
            product={product}
            stars={renderStars(product.rating)}
          />

          <ProductPricing
            product={product}
            finalPrice={finalPrice}
          />

          <ProductActions
            quantity={quantity}
            couponCode={couponCode}
            couponMessage={couponMessage}
            isWishlisted={isWishlisted}
            inStock={product.stock > 0}
            onQuantityChange={handleQuantityChange}
            onCouponChange={setCouponCode}
            onApplyCoupon={applyCoupon}
            onAddToCart={handleAddToCart}
            onToggleWishlist={toggleWishlist}
          />

          <DeliveryEstimator
            postcode={postcode}
            message={deliveryMessage}
            onPostcodeChange={setPostcode}
          />
        </section>
      </div>

      <ProductTabs
        product={product}
        reviews={reviews}
        loadingReviews={loadingReviews}
        sortReviewsBy={sortReviewsBy}
        onSortReviewsChange={setSortReviewsBy}
        activeTab={activeTab}
        onActiveTabChange={setActiveTab}
        stars={renderStars}
      />

      <Recommendations
        recommendations={recommendations}
        loading={loadingRecommendations}
        currency={product.currency}
      />

      <RecentlyViewed
        products={recentlyViewed}
      />
    </main>
  );
}