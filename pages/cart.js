import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    cartCount,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <main className="container py-5">
      <div className="cart-heading mb-4">
        <p className="text-muted">Your shopping bag</p>
        <h1>Shopping Cart</h1>
        <p>{cartCount} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <i className="bi bi-cart3"></i>
          <h3>Your cart is empty</h3>
          <p>Looks like you haven't added anything yet.</p>

          <Link href="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.title} />
                  </div>

                  <div className="cart-item-details">
                    <p className="product-category">{item.category}</p>
                    <h3>{item.title}</h3>
                    <p className="cart-item-price">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <div className="quantity-control">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <button
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <i className="bi bi-trash"></i> Remove
                    </button>
                  </div>
                </div>
              ))}

              <button className="clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="cart-summary">
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Items ({cartCount})</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="summary-row">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>

              <hr />

              <div className="summary-total">
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <Link href="/products" className="checkout-btn">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}