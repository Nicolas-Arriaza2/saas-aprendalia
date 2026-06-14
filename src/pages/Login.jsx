import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DEMO_USERS = [
  { email: 'admin@aprendalia.com', password: 'admin', rol: 'admin' },
  { email: 'carlos@ejemplo.com', password: 'emprendedor', rol: 'emprendedor' },
  { email: 'ana@aprendalia.com', password: 'mentor', rol: 'mentor' },
]

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: conectar con auth real (Supabase)
    const user = DEMO_USERS.find(
      u => u.email === form.email.trim().toLowerCase() && u.password === form.password
    )
    if (user) {
      navigate('/dashboard')
    } else {
      setError('Credenciales incorrectas')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-primary mb-1">Aprendalia</h1>
        <p className="text-sm text-gray-500 mb-6">Panel de administración</p>
        <p className="text-xs text-gray-400 mb-4">
          Demo estudiante: carlos@ejemplo.com / emprendedor
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="admin@aprendalia.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-2 rounded-lg transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}
