import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import HostelCard from '../components/ui/HostelCard'
import { mockHostels } from '../data/mockHostels'

export default function HomePage() {
  const heroRef = useRef(null)
  const [query, setQuery] = useState('')
  const [searchText, setSearchText] = useState('')

  useEffect(() => {
    if (!heroRef.current) return
    gsap.fromTo(
      heroRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
    )
  }, [])

  const filteredHostels = useMemo(() => {
    const term = searchText.trim().toLowerCase()
    if (!term) return mockHostels
    return mockHostels.filter(
      (hostel) =>
        hostel.name.toLowerCase().includes(term) ||
        hostel.location.toLowerCase().includes(term),
    )
  }, [searchText])

  const handleSearch = (event) => {
    event.preventDefault()
    setSearchText(query)
  }

  return (
    <main className="container">
      <section className="hero" ref={heroRef}>
        <form className="search-wrap" onSubmit={handleSearch}>
          <input
            className="search-input"
            type="search"
            placeholder="Search by hostel name or location"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </form>
        <h1>Find cheap hostels near your location.</h1>
        <p>
          HostelHunt compares budget hostels instantly with smooth browsing for mobile and desktop in one responsive site.
        </p>
      </section>

      <section className="hostel-grid">
        {filteredHostels.map((item) => (
          <HostelCard key={item.id} hostel={item} />
        ))}
        {filteredHostels.length === 0 && <p>No hostels found for "{searchText}".</p>}
      </section>
    </main>
  )
}
