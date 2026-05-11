import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/products" className="back-link">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <Link to="/products" className="back-link">← Back to Products</Link>

      <div className="product-detail">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h1 className="product-title">{product.name}</h1>

          <div className="product-rating">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                ★
              </span>
            ))}
            <span className="rating-text">{product.rating} / 5.0</span>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-price">${product.price.toFixed(2)}</div>

          <div className="stock-info">
            {product.stock > 10 ? (
              <span className="in-stock">✓ In Stock ({product.stock} available)</span>
            ) : product.stock > 0 ? (
              <span className="low-stock">⚠ Only {product.stock} left in stock!</span>
            ) : (
              <span className="out-stock">✗ Out of Stock</span>
            )}
          </div>

          <button
            className="add-to-cart-btn"
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          <div className="product-features">
            <div className="feature">
              <span>🚚</span>
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="feature">
              <span>↩️</span>
              <span>30-day return policy</span>
            </div>
            <div className="feature">
              <span>✓</span>
              <span>1-year warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
