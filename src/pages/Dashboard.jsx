import { useEffect, useState } from 'react'
import { getDashboardStats, getHealth } from '../lib/api.js'

export default function Dashboard() {
  const [backendStatus, setBackendStatus] = useState('checking')
  const [stats, setStats] = useState(null)
  const [ejes, setEjes] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    getHealth()
      .then(data => setBackendStatus(data.db === 'connected' ? 'ok' : 'error'))
      .catch(() => setBackendStatus('error'))

    getDashboardStats()
      .then(data => {
        setStats(data.stats)
        setEjes(data.ejes || [])
      })
      .catch(err => setError(err.message))
  }, [])

  const cards = [
    { label: 'Emprendimientos', value: stats?.emprendimientos ?? '-' },
    { label: 'Cohortes activas', value: stats?.cohortes_activas ?? '-' },
    { label: 'Tareas vencidas', value: stats?.tareas_vencidas ?? '-' },
    { label: 'Resúmenes IA', value: stats?.resumenes_generados ?? '-' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
          backendStatus === 'ok'
            ? 'bg-green-100 text-green-700'
            : backendStatus === 'error'
            ? 'bg-red-100 text-red-600'
            : 'bg-gray-100 text-gray-500'
        }`}>
          Backend: {backendStatus === 'ok' ? 'conectado' : backendStatus === 'error' ? 'sin conexión' : 'verificando...'}
        </span>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 text-sm mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
            <p className="text-2xl font-bold text-primary">{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-primary mb-4">Avance promedio por eje</h2>
        <div className="space-y-3">
          {ejes.map(({ eje, promedio }) => (
            <div key={eje}>
              <div className="flex justify-between text-sm mb-1">
                <span className="capitalize text-gray-700">{eje}</span>
                <span className="text-gray-500 font-medium">{promedio}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${promedio}%` }} />
              </div>
            </div>
          ))}
          {ejes.length === 0 && <p className="text-sm text-gray-400">Sin datos de ejes.</p>}
        </div>
      </div>
    </div>
  )
}
