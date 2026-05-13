import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Header() {
  const { theme, toggleTheme, favorites } = useContext(AppContext)

  return (
    <header className='header'>
      <h1>Sistema de Favoritos</h1>

      <div className='header-actions'>
        <button onClick={toggleTheme}>
          Tema: {theme === 'light' ? 'Claro' : 'Escuro'}
        </button>

        <span>
          Favoritos: {favorites.length}
        </span>
      </div>
    </header>
  )
 }

export default Header 