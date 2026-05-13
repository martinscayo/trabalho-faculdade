import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function ProductCard({ product }) {
  const { addFavorite } = useContext(AppContext)

  return (
    <div className='card'>
      <h3>{product.name}</h3>
      <p>{product.price}</p>

      <button onClick={() => addFavorite(product)}>
        Adicionar aos Favoritos
      </button>
    </div>
  )
}

export default ProductCard