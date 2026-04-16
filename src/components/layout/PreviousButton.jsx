import { useLocation, useNavigate } from 'react-router-dom'

export default function PreviousButton() {
  const navigate = useNavigate()
  const location = useLocation()

  if (location.pathname === '/') {
    return null
  }

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1)
      return
    }
    navigate('/')
  }

  return (
    <div className="container previous-wrap">
      <button className="btn btn-ghost previous-btn" type="button" onClick={goBack}>
        ← Previous
      </button>
    </div>
  )
}
