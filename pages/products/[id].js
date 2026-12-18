
import Link from "next/link";
import { getProducts, getProductById } from "../../data/products";

export default function ProductDetails({ product, error }) {
  if (error || !product) {
    return (
      <main className="container py-5">
        <h2>Product not found</h2>
        <Link href="/products">Back to Products</Link>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="mb-4">
        <Link href="/products" className="back-link">
          <i className="bi bi-arrow-left"></i> Back to Products
        </Link>
      </div>

      <div className="row g-5 align-items-center">
        <div className="col-md-6">
          <div className="product-detail-image">
            <img src={product.image} alt={product.title} />
          </div>
        </div>

        <div className="col-md-6">
          <p className="product-category">{product.category}</p>

          <h1 className="product-detail-title">{product.title}</h1>

          <div className="product-rating mb-3">
            <i className="bi bi-star-fill"></i>
            <span>{product.rating?.rate ?? "N/A"}</span>
            <small>({product.rating?.count ?? 0} reviews)</small>
          </div>

          <h2 className="product-detail-price">
            ${Number(product.price).toFixed(2)}
          </h2>

          <p className="product-description">
            {product.description}
          </p>

          <div className="d-flex gap-3 mt-4">
            <button className="add-to-cart-btn">
              <i className="bi bi-cart-plus"></i> Add to Cart
            </button>

            <Link href="/cart" className="continue-shopping-btn">
              View Cart
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export async function getStaticPaths() {
  try {
    const products = await getProducts();

    return {
      paths: products.map((product) => ({
        params: { id: String(product.id) },
      })),
      fallback: "blocking",
    };
  } catch (error) {
    return {
      paths: [],
      fallback: "blocking",
    };
  }
}

export async function getStaticProps({ params }) {
  try {
    const product = await getProductById(params.id);

    if (!product || !product.id) {
      return { notFound: true };
    }

    return {
      props: { product, error: false },
      revalidate: 60,
    };
  } catch (error) {
    return {
      props: { product: null, error: true },
      revalidate: 60,
    };
  }
}
