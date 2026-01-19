import ProductList from "../components/ProductList";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Style</h1>
          <p>
            Premium clothing collections for every occasion.
            Elevate your fashion today.
          </p>
          <a href="#products" className="hero-btn">
            Shop Now
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <h2>Latest Collection</h2>
        <ProductList />
      </section>
    </div>
  );
}

export default Home;
