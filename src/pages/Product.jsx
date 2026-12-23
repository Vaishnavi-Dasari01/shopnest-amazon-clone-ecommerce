import { Link, useParams } from 'react-router-dom'
import { products } from '../data'
import { useCart } from '../context/CartContext'
export default function Product() {
  const { id } = useParams(); const product = products.find(p => p.id === Number(id)); const { addToCart } = useCart()
  if (!product) return <main className="page"><h2>Product not found</h2><Link to="/">Back to shopping</Link></main>
  return <main className="page detail"><img src={product.image} alt={product.title}/><div><p className="eyebrow">{product.category}</p><h1>{product.title}</h1><p className="rating">★ {product.rating} customer rating</p><h2 className="price">₹{product.price.toLocaleString('en-IN')}</h2><p>{product.description}</p><p className="delivery">✓ In stock · Demo product</p><button className="primary-btn" onClick={() => addToCart(product)}>Add to cart</button><p><Link to="/">← Continue shopping</Link></p></div></main>
}
