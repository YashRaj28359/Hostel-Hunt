import { createContext, useContext, useMemo, useState } from 'react'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    const raw = localStorage.getItem('favoriteHostelIds')
    return raw ? JSON.parse(raw) : []
  })

  const toggleFavorite = (hostelId) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(hostelId)
        ? prev.filter((id) => id !== hostelId)
        : [...prev, hostelId]
      localStorage.setItem('favoriteHostelIds', JSON.stringify(next))
      return next
    })
  }

  const isFavorite = (hostelId) => favoriteIds.includes(hostelId)

  const value = useMemo(
    () => ({ favoriteIds, toggleFavorite, isFavorite }),
    [favoriteIds],
  )

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}
