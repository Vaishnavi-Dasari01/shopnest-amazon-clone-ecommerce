import { createContext, useContext, useEffect, useMemo, useState } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopnest-cart') || '[]') } catch { return [] }
  })
  useEffect(() => localStorage.setItem('shopnest-cart', JSON.stringify(items)), [items])
  const addToCart = product => setItems(current => {
    const found = current.find(item => item.id === product.id)
    return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
  })
  const changeQuantity = (id, amount) => setItems(current => current.map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter(item => item.quantity > 0))
  const removeFromCart = id => setItems(current => current.filter(item => item.id !== id))
  const value = useMemo(() => ({ items, addToCart, changeQuantity, removeFromCart, count: items.reduce((sum, item) => sum + item.quantity, 0), total: items.reduce((sum, item) => sum + item.price * item.quantity, 0) }), [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
