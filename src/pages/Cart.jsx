import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
export default function Cart() {
  const { items, total, changeQuantity, removeFromCart } = useCart()
  return <main className="page cart-page"><p className="eyebrow">YOUR BAG</p><h1>Shopping cart</h1>
    {!items.length ? <div className="empty-cart"><p>Your cart is empty.</p><Link className="primary-btn inline-btn" to="/">Continue shopping</Link></div> : <div className="cart-layout"><section>{items.map(item => <article className="cart-item" key={item.id}><img src={item.image} alt={item.title}/><div className="cart-item-info"><h3>{item.title}</h3><strong>₹{item.price.toLocaleString('en-IN')}</strong><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label="Increase quantity">+</button><button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button></div></div></article>)}</section>
      <aside className="summary"><h2>Order summary</h2><p>Subtotal <strong>₹{total.toLocaleString('en-IN')}</strong></p><p>Delivery <strong>Free</strong></p><hr/><p className="grand-total">Total <strong>₹{total.toLocaleString('en-IN')}</strong></p><button className="primary-btn" onClick={() => alert('Demo only: no real payment is processed.')}>Proceed to checkout</button><small>Demo checkout only. No payment is collected.</small></aside></div>}
  </main>
}
