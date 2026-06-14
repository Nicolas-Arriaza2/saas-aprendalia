import { useEffect, useMemo, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  actualizarEstadoTarea,
  crearSesion,
  crearTarea,
  generarResumen,
  getEmprendimientoDetalle,
} from '../lib/api.js'

const estadoEjeColor = {
  sin_iniciar: 'bg-gray-100 text-gray-500',
  en_progreso: 'bg-yellow-100 text-yellow-700',
  avanzado: 'bg-blue-100 text-blue-700',
  completo: 'bg-green-100 text-green-700',
}

const estadoTareaColor = {
  pendiente: 'bg-gray-100 text-gray-500',
  en_progreso: 'bg-yellow-100 text-yellow-700',
  completada: 'bg-green-100 text-green-700',
}

const EJES = ['legal', 'producto', 'clientes', 'marketing', 'financiamiento']

export default function EmprendimientoDetalle() {
  const { id } = useParams()

  const [loadingDetalle, setLoadingDetalle] = useState(true)
  const [errorDetalle, setErrorDetalle] = useState('')
  const [emprendimiento, setEmprendimiento] = useState(null)
  const [ejes, setEjes] = useState([])
  const [tareas, setTareas] = useState([])
  const [sesiones, setSesiones] = useState([])

  const [resumen, setResumen] = useState(null)
  const [loadingResumen, setLoadingResumen] = useState(false)
  const [errorResumen, setErrorResumen] = useState('')
  const [enviarCorreo, setEnviarCorreo] = useState(false)

  const [nuevaTarea, setNuevaTarea] = useState({
    titulo: '',
    descripcion: '',
    eje: 'legal',
    fecha_limite: '',
  })
  const [guardandoTarea, setGuardandoTarea] = useState(false)
  const [errorTarea, setErrorTarea] = useState('')
  const [nuevaSesion, setNuevaSesion] = useState({ fecha: '', notas: '' })
  const [guardandoSesion, setGuardandoSesion] = useState(false)
  const [errorSesion, setErrorSesion] = useState('')

  const tareasOrdenadas = useMemo(() => {
    const prioridad = { pendiente: 0, en_progreso: 1, completada: 2 }
    return [...tareas].sort((a, b) => {
      const pa = prioridad[a.estado] ?? 99
      const pb = prioridad[b.estado] ?? 99
      if (pa !== pb) return pa - pb
      return String(a.titulo).localeCompare(String(b.titulo))
    })
  }, [tareas])

  const cargarDetalle = async () => {
    setLoadingDetalle(true)
    setErrorDetalle('')
    try {
      const data = await getEmprendimientoDetalle(id)
      setEmprendimiento(data.emprendimiento)
      setEjes(data.ejes || [])
      setTareas(data.tareas || [])
      setSesiones(data.sesiones || [])
    } catch (err) {
      setErrorDetalle(err.message)
    } finally {
      setLoadingDetalle(false)
    }
  }

  useEffect(() => {
    cargarDetalle()
  }, [id])

  const handleGenerarResumen = async () => {
    setLoadingResumen(true)
    setErrorResumen('')
    try {
      const data = await generarResumen(id, enviarCorreo)
      setResumen(data.resumen)
    } catch (err) {
      setErrorResumen(err.message)
    } finally {
      setLoadingResumen(false)
    }
  }

  const handleCrearTarea = async (e) => {
    e.preventDefault()
    setErrorTarea('')

    if (!nuevaTarea.titulo.trim()) {
      setErrorTarea('Debes ingresar un titulo para la tarea')
      return
    }

    setGuardandoTarea(true)
    try {
      const payload = {
        titulo: nuevaTarea.titulo,
        descripcion: nuevaTarea.descripcion,
        eje: nuevaTarea.eje,
        fecha_limite: nuevaTarea.fecha_limite || null,
      }
      const data = await crearTarea(id, payload)
      setTareas(prev => [data.tarea, ...prev])
      setNuevaTarea({ titulo: '', descripcion: '', eje: 'legal', fecha_limite: '' })
    } catch (err) {
      setErrorTarea(err.message)
    } finally {
      setGuardandoTarea(false)
    }
  }

  const handleCambiarEstadoTarea = async (tareaId, estado) => {
    try {
      const data = await actualizarEstadoTarea(tareaId, estado)
      setTareas(prev => prev.map(t => (t.id === tareaId ? data.tarea : t)))
    } catch (err) {
      setErrorTarea(err.message)
    }
  }

  const handleCrearSesion = async (e) => {
    e.preventDefault()
    setErrorSesion('')
    setGuardandoSesion(true)
    try {
      const payload = {
        fecha: nuevaSesion.fecha ? new Date(nuevaSesion.fecha).toISOString() : null,
        notas: nuevaSesion.notas,
      }
      const data = await crearSesion(id, payload)
      setSesiones(prev => [data.sesion, ...prev])
      setNuevaSesion({ fecha: '', notas: '' })
    } catch (err) {
      setErrorSesion(err.message)
    } finally {
      setGuardandoSesion(false)
    }
  }

  if (loadingDetalle) {
    return <div className="text-sm text-gray-500">Cargando detalle del emprendimiento...</div>
  }

  if (errorDetalle) {
    return (
      <div className="bg-red-50 border border-red-100 text-red-600 rounded-xl p-4 text-sm">
        {errorDetalle}
      </div>
    )
  }

  if (!emprendimiento) {
    return <div className="text-sm text-gray-500">No se encontro el emprendimiento.</div>
  }

  return (
    <div>
      <div className="mb-6">
        <Link to="/emprendimientos" className="text-sm text-gray-400 hover:text-primary">
          ← Emprendimientos
        </Link>
        <h1 className="text-2xl font-bold text-primary mt-1">{emprendimiento.nombre}</h1>
        <p className="text-sm text-gray-500">{emprendimiento.descripcion || 'Sin descripcion'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-primary mb-4">Avance por ejes</h2>
            <div className="space-y-4">
              {ejes.map(e => (
                <div key={e.eje}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="capitalize text-sm font-medium text-gray-700">{e.eje}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estadoEjeColor[e.estado]}`}>
                      {e.estado.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${e.progreso}%` }} />
                  </div>
                  <span className="text-xs text-gray-400">{e.progreso}%</span>
                </div>
              ))}
              {ejes.length === 0 && <p className="text-sm text-gray-400">Sin ejes registrados.</p>}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-primary mb-4">Tareas</h2>

            <form onSubmit={handleCrearTarea} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-5">
              <input
                value={nuevaTarea.titulo}
                onChange={e => setNuevaTarea(prev => ({ ...prev, titulo: e.target.value }))}
                className="md:col-span-2 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="Titulo tarea"
              />
              <select
                value={nuevaTarea.eje}
                onChange={e => setNuevaTarea(prev => ({ ...prev, eje: e.target.value }))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                {EJES.map(eje => (
                  <option key={eje} value={eje}>{eje}</option>
                ))}
              </select>
              <input
                type="date"
                value={nuevaTarea.fecha_limite}
                onChange={e => setNuevaTarea(prev => ({ ...prev, fecha_limite: e.target.value }))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                value={nuevaTarea.descripcion}
                onChange={e => setNuevaTarea(prev => ({ ...prev, descripcion: e.target.value }))}
                className="md:col-span-3 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={2}
                placeholder="Descripcion (opcional)"
              />
              <button
                type="submit"
                disabled={guardandoTarea}
                className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-light disabled:opacity-50"
              >
                {guardandoTarea ? 'Guardando...' : 'Crear tarea'}
              </button>
            </form>

            {errorTarea && <p className="text-xs text-red-500 mb-3">{errorTarea}</p>}

            <div className="space-y-2">
              {tareasOrdenadas.map(t => (
                <div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0 gap-3">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{t.titulo}</p>
                    <p className="text-xs text-gray-400 capitalize">
                      {t.eje || 'sin eje'}
                      {t.fecha_limite ? ` · limite: ${new Date(t.fecha_limite).toLocaleDateString('es-CL')}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${estadoTareaColor[t.estado]}`}>
                      {t.estado.replace('_', ' ')}
                    </span>
                    <select
                      value={t.estado}
                      onChange={e => handleCambiarEstadoTarea(t.id, e.target.value)}
                      className="text-xs border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="pendiente">pendiente</option>
                      <option value="en_progreso">en_progreso</option>
                      <option value="completada">completada</option>
                    </select>
                  </div>
                </div>
              ))}
              {tareasOrdenadas.length === 0 && <p className="text-sm text-gray-400">No hay tareas registradas.</p>}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="font-semibold text-primary mb-4">Sesiones recientes</h2>

            <form onSubmit={handleCrearSesion} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              <input
                type="datetime-local"
                value={nuevaSesion.fecha}
                onChange={e => setNuevaSesion(prev => ({ ...prev, fecha: e.target.value }))}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              />
              <textarea
                value={nuevaSesion.notas}
                onChange={e => setNuevaSesion(prev => ({ ...prev, notas: e.target.value }))}
                className="md:col-span-2 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                rows={2}
                placeholder="Notas de la sesion"
              />
              <button
                type="submit"
                disabled={guardandoSesion}
                className="bg-primary text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-light disabled:opacity-50"
              >
                {guardandoSesion ? 'Guardando...' : 'Registrar sesion'}
              </button>
            </form>

            {errorSesion && <p className="text-xs text-red-500 mb-3">{errorSesion}</p>}

            <div className="space-y-3">
              {sesiones.map(s => (
                <div key={s.id} className="text-sm">
                  <p className="font-medium text-gray-600">{new Date(s.fecha).toLocaleDateString('es-CL')}</p>
                  <p className="text-gray-500">{s.notas || 'Sin notas'}</p>
                </div>
              ))}
              {sesiones.length === 0 && <p className="text-sm text-gray-400">Sin sesiones registradas.</p>}
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-6">
            <h2 className="font-semibold text-primary mb-1">Resumen IA</h2>
            <p className="text-xs text-gray-400 mb-4">Generado por Claude a partir del avance del emprendimiento.</p>

            <label className="flex items-center gap-2 text-sm text-gray-600 mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={enviarCorreo}
                onChange={e => setEnviarCorreo(e.target.checked)}
                className="accent-primary"
              />
              Enviar por correo al emprendedor
            </label>

            <button
              onClick={handleGenerarResumen}
              disabled={loadingResumen}
              className="w-full bg-primary hover:bg-primary-light text-white text-sm font-semibold py-2 rounded-lg transition-colors disabled:opacity-50"
            >
              {loadingResumen ? 'Generando...' : 'Generar resumen'}
            </button>

            {errorResumen && <p className="text-xs text-red-500 mt-3">{errorResumen}</p>}

            {resumen && (
              <div className="mt-4 text-sm text-gray-700 leading-relaxed border-t pt-4">
                <p className="text-xs text-gray-400 mb-2">
                  Generado el {new Date(resumen.generado_at).toLocaleString('es-CL')}
                </p>
                <p className="whitespace-pre-line">{resumen.contenido}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
