import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    try {
      setError('')
      await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      if (err?.code === 'ERR_NETWORK') {
        setError('Backend is unreachable. Start backend and MongoDB, then try again.')
        return
      }
      setError(err?.response?.data?.message || 'Login failed')
    }
  }

  return (
    <form className="form-wrap" onSubmit={onSubmit}>
      <h2>Welcome back</h2>
      <label>Email</label>
      <input
        type="email"
        required
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
      />
      <label>Password</label>
      <input
        type="password"
        required
        value={form.password}
        onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
      />
      {error && <p>{error}</p>}
      <button className="btn btn-primary" type="submit">
        Login
      </button>
    </form>
  )
}
