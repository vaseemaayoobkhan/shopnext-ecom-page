
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link
        href={`/products/${product.id}`}
        className="product-image-wrapper"
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3 className="product-title">{product.title}</h3>

        <div className="product-rating">
          <i className="bi bi-star-fill"></i>
          <span>{product.rating?.rate ?? "N/A"}</span>
          <small>({product.rating?.count ?? 0} reviews)</small>
        </div>

        <div className="product-bottom">
          <span className="product-price">
            ${Number(product.price).toFixed(2)}
          </span>

          <button
            className="view-product-btn"
            onClick={() => addToCart(product)}
          >
            <i className="bi bi-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
