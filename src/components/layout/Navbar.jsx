import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Logo from '../ui/Logo'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="container nav">
      <Link to="/">
        <Logo />
      </Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
        {user ? (
          <button className="btn btn-ghost" onClick={logout}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link className="btn btn-primary" to="/register">
              Join Free
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}
