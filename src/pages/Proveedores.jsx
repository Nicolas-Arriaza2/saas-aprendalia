import { useEffect, useState } from 'react'
import { getProveedores } from '../lib/api.js'

const tipoColor = {
  coach: 'bg-purple-100 text-purple-700',
  universidad: 'bg-blue-100 text-blue-700',
  colegio: 'bg-cyan-100 text-cyan-700',
  profesor: 'bg-green-100 text-green-700',
}

const TIPOS = [
  { label: 'Todos', value: '' },
  { label: 'Coach', value: 'coach' },
  { label: 'Universidad', value: 'universidad' },
  { label: 'Colegio', value: 'colegio' },
  { label: 'Profesor', value: 'profesor' },
]

export default function Proveedores() {
  const [tipo, setTipo] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    getProveedores(tipo)
      .then(data => setItems(data.proveedores || []))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [tipo])

  return (
    <div>
      <div className="flex items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-primary">Directorio de proveedores</h1>
        <select
          value={tipo}
          onChange={e => setTipo(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
        >
          {TIPOS.map(t => (
            <option key={t.label} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      {loading && <div className="text-sm text-gray-500">Cargando proveedores...</div>}

      {!loading && error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{p.nombre}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${tipoColor[p.tipo] || 'bg-gray-100 text-gray-500'}`}>
                  {p.tipo}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-4">{p.descripcion || 'Sin descripcion'}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-accent">
                  ${Number(p.precio || 0).toLocaleString('es-CL')} CLP
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${p.publicado ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                  {p.publicado ? 'Publicado' : 'Oculto'}
                </span>
              </div>
            </div>
          ))}
          {items.length === 0 && <p className="text-sm text-gray-400">No hay proveedores para este filtro.</p>}
        </div>
      )}
    </div>
  )
}
