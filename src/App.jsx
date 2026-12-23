import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
export default function App() {
  const [search, setSearch] = useState('')
  return <div className="app-shell"><Header onSearch={setSearch}/><Routes><Route path="/" element={<Home search={search}/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/cart" element={<Cart/>}/></Routes><footer>© 2026 ShopNest Demo · Built for React learning</footer></div>
}
