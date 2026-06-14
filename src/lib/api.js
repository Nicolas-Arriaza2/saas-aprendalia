const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002'

async function parseResponse(res, defaultErrorMessage) {
  if (!res.ok) {
    let errMessage = defaultErrorMessage
    try {
      const err = await res.json()
      errMessage = err.error || defaultErrorMessage
    } catch (_e) {
      // Ignore parse errors and keep default message.
    }
    throw new Error(errMessage)
  }
  return res.json()
}

export async function getHealth() {
  const res = await fetch(`${API_URL}/health`)
  return parseResponse(res, 'No se pudo verificar el estado del backend')
}

export async function getDashboardStats() {
  const res = await fetch(`${API_URL}/dashboard/stats`)
  return parseResponse(res, 'No se pudo cargar el dashboard')
}

export async function getEmprendimientos() {
  const res = await fetch(`${API_URL}/emprendimientos`)
  return parseResponse(res, 'No se pudo cargar emprendimientos')
}

export async function getEmprendimientoDetalle(emprendimientoId) {
  const res = await fetch(`${API_URL}/emprendimientos/${emprendimientoId}`)
  return parseResponse(res, 'No se pudo cargar el detalle del emprendimiento')
}

export async function crearSesion(emprendimientoId, payload) {
  const res = await fetch(`${API_URL}/emprendimientos/${emprendimientoId}/sesiones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseResponse(res, 'No se pudo crear la sesion')
}

export async function crearTarea(emprendimientoId, payload) {
  const res = await fetch(`${API_URL}/emprendimientos/${emprendimientoId}/tareas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseResponse(res, 'No se pudo crear la tarea')
}

export async function actualizarEstadoTarea(tareaId, estado) {
  const res = await fetch(`${API_URL}/emprendimientos/tareas/${tareaId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ estado }),
  })
  return parseResponse(res, 'No se pudo actualizar la tarea')
}

export async function generarResumen(emprendimientoId, enviarCorreo = false) {
  const res = await fetch(`${API_URL}/resumen`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ emprendimiento_id: emprendimientoId, enviar_correo: enviarCorreo }),
  })
  return parseResponse(res, 'Error generando resumen')
}

export async function getProveedores(tipo = '') {
  const query = tipo ? `?tipo=${encodeURIComponent(tipo)}` : ''
  const res = await fetch(`${API_URL}/proveedores${query}`)
  return parseResponse(res, 'No se pudo cargar proveedores')
}

export async function getCanvas(emprendimientoId, tipo) {
  const res = await fetch(`${API_URL}/emprendimientos/${emprendimientoId}/canvases/${tipo}`)
  return parseResponse(res, 'No se pudo cargar el canvas')
}

export async function guardarCanvas(emprendimientoId, tipo, contenido) {
  const res = await fetch(`${API_URL}/emprendimientos/${emprendimientoId}/canvases/${tipo}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contenido }),
  })
  return parseResponse(res, 'No se pudo guardar el canvas')
}
