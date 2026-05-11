import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import './HomePage.css';

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <Link to="/products" className="shop-now-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-container">
          <h2>Featured Products</h2>
          <p className="section-subtitle">Top picks just for you</p>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="view-all">
            <Link to="/products" className="view-all-btn">
              View All Products →
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="section-container">
          <div className="features-grid">
            <div className="feature-box">
              <span className="feature-icon">🚚</span>
              <h3>Free Shipping</h3>
              <p>On orders over $50</p>
            </div>
            <div className="feature-box">
              <span className="feature-icon">↩️</span>
              <h3>Easy Returns</h3>
              <p>30-day return policy</p>
            </div>
            <div className="feature-box">
              <span className="feature-icon">✓</span>
              <h3>Quality Guaranteed</h3>
              <p>1-year warranty on all products</p>
            </div>
            <div className="feature-box">
              <span className="feature-icon">💬</span>
              <h3>24/7 Support</h3>
              <p>Always here to help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
