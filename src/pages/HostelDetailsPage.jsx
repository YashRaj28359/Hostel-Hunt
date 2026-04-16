import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { mockHostels } from '../data/mockHostels'

export default function HostelDetailsPage() {
  const { hostelId } = useParams()
  const hostel = mockHostels.find((item) => String(item.id) === hostelId)
  const photos = hostel?.photos?.length ? hostel.photos : hostel ? [hostel.image] : []
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  useEffect(() => {
    setCurrentPhotoIndex(0)
  }, [hostelId])

  const showPrevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1))
  }

  const showNextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1))
  }

  if (!hostel) {
    return (
      <main className="container details-page">
        <h1>Hostel not found</h1>
        <Link className="btn btn-ghost" to="/">
          Back to Home
        </Link>
      </main>
    )
  }

  return (
    <main className="container details-page">
      <section className="details-hero">
        <img src={hostel.image} alt={hostel.name} />
        <div>
          <h1>{hostel.name}</h1>
          <p className="card-location">{hostel.location}</p>
          <p className="rating-row">
            <span className="stars">{'★'.repeat(Math.round(hostel.rating))}</span>
            <span>
              {hostel.rating} ({hostel.reviews} reviews)
            </span>
          </p>
          <p>{hostel.description}</p>
          <p className="price">Starting from ${hostel.price}/month</p>
          <p>
            Contact: <strong>{hostel.contactNumber}</strong>
          </p>
          <button className="btn btn-primary">Continue for Rent</button>
        </div>
      </section>

      <section className="details-section">
        <h2>Hostel Photos</h2>
        <div className="photo-slider">
          <img
            className="photo-main"
            src={photos[currentPhotoIndex]}
            alt={`${hostel.name} photo ${currentPhotoIndex + 1}`}
            loading="lazy"
          />
          <button className="slider-overlay slider-left" type="button" onClick={showPrevPhoto}>
            ‹
          </button>
          <button className="slider-overlay slider-right" type="button" onClick={showNextPhoto}>
            ›
          </button>
          <span className="slider-indicator">
            {currentPhotoIndex + 1} / {photos.length}
          </span>
        </div>
      </section>

      <section className="details-section">
        <h2>Room Options</h2>
        <div className="rooms-grid">
          {hostel.rooms.map((room) => (
            <article className="room-card" key={room.type}>
              <h3>{room.type}</h3>
              <p className="price">${room.rent}/month</p>
              <p>{room.seatsLeft} seats left</p>
            </article>
          ))}
        </div>
      </section>

      <section className="details-section">
        <h2>Hostel Facilities</h2>
        <div className="amenities-wrap">
          {hostel.amenities.map((amenity) => (
            <span className="amenity-pill" key={amenity}>
              {amenity}
            </span>
          ))}
        </div>
      </section>
    </main>
  )
}
