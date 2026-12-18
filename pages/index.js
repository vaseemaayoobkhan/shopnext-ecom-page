
import Link from "next/link";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../data/products";

export default function Home({ products, error }) {
  return (
    <main>
      <Hero />
      <Categories />

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="featured-heading">
            <div>
              <p className="home-section-label">OUR COLLECTION</p>
              <h2>Featured Products</h2>
              <p>Discover products picked for your everyday life.</p>
            </div>

            <Link href="/products" className="view-all-link">
              View All Products <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          {error ? (
            <p>Unable to load products. Please try again later.</p>
          ) : (
            <div className="row g-4">
              {products.map((product) => (
                <div
                  className="col-12 col-sm-6 col-lg-3"
                  key={product.id}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="home-promo-section">
        <div className="container">
          <div className="home-promo-banner">
            <div>
              <p className="home-section-label">SHOP MORE, SAVE MORE</p>
              <h2>Find Something You'll Love.</h2>
              <p>
                Explore our collection of everyday essentials,
                fashion, electronics and more.
              </p>
              <Link href="/products" className="promo-button">
                Explore Collection
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="promo-decoration">
              <i className="bi bi-bag-heart"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Why Shop Next */}
      <section className="why-shop-section">
        <div className="container">
          <div className="text-center mb-5">
            <p className="home-section-label">THE SHOP NEXT EXPERIENCE</p>
            <h2>Why Shop With Us?</h2>
          </div>

          <div className="row g-4">
            <div className="col-12 col-md-4">
              <div className="home-benefit">
                <i className="bi bi-truck"></i>
                <h3>Free Shipping</h3>
                <p>Enjoy free shipping on orders over $49.</p>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="home-benefit">
                <i className="bi bi-shield-check"></i>
                <h3>Secure Shopping</h3>
                <p>Enjoy a simple and secure shopping experience.</p>
              </div>
            </div>

            <div className="col-12 col-md-4">
              <div className="home-benefit">
                <i className="bi bi-arrow-repeat"></i>
                <h3>Easy Returns</h3>
                <p>Shop with confidence with our easy-return promise.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export async function getStaticProps() {
  try {
    const allProducts = await getProducts();

    return {
      props: {
        products: allProducts.slice(0, 8),
        error: false,
      },
      revalidate: 60,
    };
  } catch (error) {
    return {
      props: {
        products: [],
        error: true,
      },
      revalidate: 60,
    };
  }
}
