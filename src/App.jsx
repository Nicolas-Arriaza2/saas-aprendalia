import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Emprendimientos from './pages/Emprendimientos.jsx'
import EmprendimientoDetalle from './pages/EmprendimientoDetalle.jsx'
import Proveedores from './pages/Proveedores.jsx'
import Login from './pages/Login.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="emprendimientos" element={<Emprendimientos />} />
          <Route path="emprendimientos/:id" element={<EmprendimientoDetalle />} />
          <Route path="proveedores" element={<Proveedores />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
