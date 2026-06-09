interface ProductActionsProps {
  quantity: number;

  couponCode: string;

  couponMessage: string;

  isWishlisted: boolean;

  inStock: boolean;

  onQuantityChange: (
    value: number
  ) => void;

  onCouponChange: (
    value: string
  ) => void;

  onApplyCoupon: () => void;

  onAddToCart: () => void;

  onToggleWishlist: () => void;
}

export const ProductActions = ({
  quantity,
  couponCode,
  couponMessage,
  isWishlisted,
  inStock,
  onQuantityChange,
  onCouponChange,
  onApplyCoupon,
  onAddToCart,
  onToggleWishlist
}: ProductActionsProps) => {
  return (
    <>
      <div style={{ marginTop: 24 }}>
        <label>
          Quantity

          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(event) =>
              onQuantityChange(
                Number(event.target.value)
              )
            }
          />
        </label>
      </div>

      <div style={{ marginTop: 24 }}>
        <label>
          Coupon

          <input
            value={couponCode}
            onChange={(event) =>
              onCouponChange(
                event.target.value
              )
            }
            placeholder="Enter coupon"
          />
        </label>

        <button
          onClick={onApplyCoupon}
        >
          Apply
        </button>

        <p>{couponMessage}</p>
      </div>

      <div style={{ marginTop: 24 }}>
        <button
          disabled={!inStock}
          onClick={onAddToCart}
        >
          Add to cart
        </button>

        <button
          onClick={onToggleWishlist}
        >
          {isWishlisted
            ? 'Remove from wishlist'
            : 'Add to wishlist'}
        </button>
      </div>
    </>
  );
}