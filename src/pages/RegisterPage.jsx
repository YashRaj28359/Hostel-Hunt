import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')

  const onSubmit = async (event) => {
    event.preventDefault()
    try {
      setError('')
      await register(form.name, form.email, form.password)
      navigate('/')
    } catch (err) {
      if (err?.code === 'ERR_NETWORK') {
        setError('Backend is unreachable. Start backend and MongoDB, then try again.')
        return
      }
      setError(err?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <form className="form-wrap" onSubmit={onSubmit}>
      <h2>Create account</h2>
      <label>Name</label>
      <input
        type="text"
        required
        value={form.name}
        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
      />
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
        Sign Up
      </button>
    </form>
  )
}
