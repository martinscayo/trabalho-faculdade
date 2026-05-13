import { createContext, useState } from 'react'

export const AppContext = createContext()

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const [favorites, setFavorites] = useState([])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const addFavorite = (product) => {
    const exists = favorites.find(item => item.id === product.id)

    if (!exists) {
      setFavorites([...favorites, product])
    }
  }
  const removeFavorite = (id) => {
    const updatedFavorites = favorites.filter(item => item.id !== id)
    setFavorites(updatedFavorites)
  }

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        favorites,
        addFavorite,
        removeFavorite
      }}
    >
      {children}
    </AppContext.Provider>
  )
}