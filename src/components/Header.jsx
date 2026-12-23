import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
export default function Header({ onSearch }) {
  const [query, setQuery] = useState('')
  const { count } = useCart()
  const navigate = useNavigate()
  function submit(e) { e.preventDefault(); onSearch(query); navigate('/') }
  return <>
    <header className="topbar"><Link to="/" className="brand">shop<span>nest</span><small> .in</small></Link>
      <form className="search" onSubmit={submit}><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products"/><button>Search</button></form>
      <nav><Link to="/">Home</Link><Link to="/cart" className="cart-link">Cart <b>{count}</b></Link></nav>
    </header>
    <div className="subbar">☰ &nbsp; All <span>Today's Deals</span><span>Customer Service</span><span>Gift Cards</span><span>Sell</span></div>
  </>
}
