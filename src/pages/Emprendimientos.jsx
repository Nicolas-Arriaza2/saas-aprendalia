import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getEmprendimientos } from '../lib/api.js'

const estadoColor = {
  activo:   'bg-green-100 text-green-700',
  pausado:  'bg-yellow-100 text-yellow-700',
  graduado: 'bg-blue-100 text-blue-700',
}

export default function Emprendimientos() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getEmprendimientos()
      .then(data => setItems(data.emprendimientos || []))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-primary">Emprendimientos</h1>
        <button className="bg-primary text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-primary-light transition-colors">
          + Nuevo
        </button>
      </div>

      {loading && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-sm text-gray-500">
          Cargando emprendimientos...
        </div>
      )}

      {!loading && error && (
        <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 text-sm">
          {error}
        </div>
      )}

      {!loading && !error && (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs text-gray-400 uppercase tracking-wide">
              <th className="px-5 py-3">Nombre</th>
              <th className="px-5 py-3">Cohorte</th>
              <th className="px-5 py-3">Mentor</th>
              <th className="px-5 py-3">Estado</th>
              <th className="px-5 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {items.map(emp => (
              <tr key={emp.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 font-medium text-gray-800">{emp.nombre}</td>
                <td className="px-5 py-4 text-gray-500">{emp.cohorte || 'Sin cohorte'}</td>
                <td className="px-5 py-4 text-gray-500">{emp.mentor || 'Sin asignar'}</td>
                <td className="px-5 py-4">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${estadoColor[emp.estado]}`}>
                    {emp.estado}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <Link
                    to={`/emprendimientos/${emp.id}`}
                    className="text-primary hover:underline font-medium"
                  >
                    Ver detalle
                  </Link>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                  No hay emprendimientos registrados aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      )}
    </div>
  )
}
