import { useContext } from 'react'

import Header from './components/Header'
import ProductCard from './components/ProductCard'
import Favorites from './components/Favorites'

import products from './data/products'
import { AppContext } from './context/AppContext'

function App() {
  const { theme } = useContext(AppContext)

  return (
    <div className={`app ${theme}`}>
      <Header />

      <main>
        <section>
          <h2>Produtos</h2>

          <div className='products-grid'>
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>

        <Favorites />
      </main>
    </div>
  )
}

export default App