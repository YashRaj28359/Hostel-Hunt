import { mockHostels } from '../data/mockHostels'
import HostelCard from '../components/ui/HostelCard'
import { useFavorites } from '../context/FavoritesContext'

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites()
  const favoriteHostels = mockHostels.filter((item) => favoriteIds.includes(item.id))

  return (
    <main className="container">
      <section className="hero">
        <h1>Your favorite hostels</h1>
        <p>Saved stays that match your budget-first travel style.</p>
      </section>
      <section className="hostel-grid">
        {favoriteHostels.map((item) => (
          <HostelCard key={item.id} hostel={item} />
        ))}
        {favoriteHostels.length === 0 && <p>No favorites yet. Tap "Add to Fav" on any card.</p>}
      </section>
    </main>
  )
}
