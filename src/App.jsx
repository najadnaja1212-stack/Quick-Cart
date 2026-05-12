import './App.css'
import Header from './components/Header'
import ProductList from './components/ProductList'
import { products } from './data/products'

function App() {
  return (
    <div className="app-shell">
      <Header
        title="Browse curated products for every day"
        subtitle="QuickCart makes it easy to discover trending items and shop with confidence."
      />
      <main>
        <ProductList products={products} />
      </main>
    </div>
  )
}

export default App
