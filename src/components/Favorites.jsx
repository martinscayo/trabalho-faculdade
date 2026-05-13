import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Favorites() {
  const { favorites, removeFavorite } = useContext(AppContext)

  return (
    <div className='favorites'>
      <h2>Lista de Favoritos</h2>

      {favorites.length === 0 ? (
        <p>Nenhum produto favoritado.</p>
      ) : (
        favorites.map(item => (
          <div key={item.id} className='favorite-item'>
            <div>
              <strong>{item.name}</strong>
              <p>{item.price}</p>
            </div>
             <button onClick={() => removeFavorite(item.id)}>
              Remover
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default Favorites
