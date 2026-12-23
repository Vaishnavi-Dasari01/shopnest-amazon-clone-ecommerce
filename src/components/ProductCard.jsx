import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  return <article className="product-card">
    <Link to={`/product/${product.id}`} className="product-image"><img src={product.image} alt={product.title}/></Link>
    <div className="product-info"><span className="category">{product.category}</span><Link to={`/product/${product.id}`} className="product-title">{product.title}</Link>
      <div className="rating">★ {product.rating} <span>({Math.floor(product.rating * 137)} reviews)</span></div>
      <strong className="price">₹{product.price.toLocaleString('en-IN')}</strong>
      <button className="primary-btn" onClick={() => addToCart(product)}>Add to cart</button>
    </div>
  </article>
}
