
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function Navbar() {
      const { cartCount } = useCart();

  return (
    <header className="site-header">

      {/* Announcement Bar */}
      <div className="announcement-bar">
        <span>🚚 Free Shipping on Orders Over $49</span>
        <span>|</span>
        <span>↻ 30-Day Easy Returns</span>
        <span>|</span>
        <span>🔒 Secure Payments</span>
      </div>

      {/* Main Header */}
      <div className="main-header">

        <Link href="/" className="brand-logo">
          <span className="brand-name">Shop Next</span>
          <small>SHOP SMART. LIVE BETTER.</small>
        </Link>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search products, brands and more..."
          />
          <button aria-label="Search">
            <i className="bi bi-search"></i>
          </button>
        </div>

        <div className="header-actions">
          <Link href="/account" className="header-action">
            <i className="bi bi-person"></i>
            <span>Account</span>
          </Link>

          <Link href="/wishlist" className="header-action">
            <i className="bi bi-heart"></i>
            <span>Wishlist</span>
          </Link>
          <Link href="/cart" className="header-action">
  <i className="bi bi-cart3"></i>
  <span>Cart</span>

  {cartCount > 0 && (
    <span className="cart-count-badge">
      {cartCount}
    </span>
  )}
</Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="category-nav">
        <Link href="/products" className="category-button">
          <i className="bi bi-list"></i>
          All Categories
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/deals">Deals</Link>
          <Link href="/products">New Arrivals</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

    </header>
  );
}
