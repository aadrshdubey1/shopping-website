import { products } from '../data/products';
import ProductCard from './ProductCard';
import './ProductList.css';

export default function ProductList() {
  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <h1>Our Products</h1>
        <p>Discover our amazing collection of quality products</p>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
