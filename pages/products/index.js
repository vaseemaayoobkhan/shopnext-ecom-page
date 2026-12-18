
import ProductCard from "../../components/ProductCard";
import { getProducts } from "../../data/products";

export default function ProductsPage({ products, error }) {
  if (error) {
    return (
      <main className="container py-5">
        <h2>Unable to load products</h2>
        <p>Please try again later.</p>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <div className="products-heading mb-4">
        <p className="text-muted">Explore our collection</p>
        <h1>All Products</h1>
        <p>Discover products for your everyday needs.</p>
      </div>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </main>
  );
}

export async function getStaticProps() {
  try {
    const products = await getProducts();

    return {
      props: {
        products,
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
