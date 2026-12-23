import { useMemo, useState } from 'react'
import { products } from '../data'
import ProductCard from '../components/ProductCard'
export default function Home({ search }) {
  const [category, setCategory] = useState('All')
  const categories = ['All', 'Electronics', 'Fashion', 'Home']
  const shown = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && p.title.toLowerCase().includes(search.toLowerCase())), [category, search])
  return <main className="page"><section className="hero"><div><p className="eyebrow">SHOP SMART. LIVE EASY.</p><h1>Find something<br/>you'll love.</h1><p>Everyday essentials, handpicked for you.</p><a href="#products" className="hero-btn">Explore products</a></div><div className="hero-art">🛍️</div></section>
    <section id="products" className="catalog"><div className="section-heading"><div><p className="eyebrow">OUR COLLECTION</p><h2>Popular products</h2></div><div className="filters">{categories.map(c => <button key={c} className={category === c ? 'filter active' : 'filter'} onClick={() => setCategory(c)}>{c}</button>)}</div></div>
      {shown.length ? <div className="product-grid">{shown.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <p className="empty">No products found. Try another search.</p>}
    </section></main>
}
