import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-label">DISCOVER SHOP NEXT</span>

        <h1>
          Elevate Your
          <br />
          Everyday
        </h1>

        <p>
          Discover quality products across every
          category – made for the way you live.
        </p>

        <Link href="/products" className="hero-button">
          Shop Now <i className="bi bi-arrow-right"></i>
        </Link>

        <div className="hero-features">
          <span>✧ Premium Quality</span>
          <span>◇ Great Prices</span>
          <span>♧ Trusted Shopping</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000"
          alt="Shop Next lifestyle collection"
        />

        <div className="sale-badge">
          <span>SUMMER SALE</span>
          <strong>UP TO 40%</strong>
          <small>OFF</small>
        </div>
      </div>
    </section>
  );
}