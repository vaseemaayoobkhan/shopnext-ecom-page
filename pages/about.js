
export default function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <p className="about-label">ABOUT SHOP NEXT</p>
          <h1>Making Everyday Shopping Better.</h1>
          <p>
            We believe shopping should be simple, enjoyable, and inspiring.
            Shop Next brings quality products and everyday essentials
            together in one convenient place.
          </p>
        </div>
      </section>

      <section className="container about-content">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                alt="Modern shopping store"
              />
            </div>
          </div>

          <div className="col-md-6">
            <p className="about-label">OUR STORY</p>
            <h2>Shopping Made Simple</h2>
            <p>
              Shop Next was created with a simple idea: make it easier
              for people to discover products they love.
            </p>
            <p>
              From electronics and fashion to home essentials, our goal
              is to provide a smooth and convenient shopping experience.
            </p>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="text-center mb-5">
            <p className="about-label">WHAT WE BELIEVE IN</p>
            <h2>Our Values</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="value-card">
                <i className="bi bi-gem"></i>
                <h3>Quality</h3>
                <p>We focus on bringing quality products to everyday shopping.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <i className="bi bi-heart"></i>
                <h3>Customer First</h3>
                <p>We aim to make every shopping experience convenient and enjoyable.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="value-card">
                <i className="bi bi-lightning-charge"></i>
                <h3>Simplicity</h3>
                <p>We make discovering and shopping for products easier.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
