import { Outlet, NavLink, useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/dashboard',       label: 'Dashboard' },
  { to: '/emprendimientos', label: 'Emprendimientos' },
  { to: '/proveedores',     label: 'Proveedores' },
]

export default function Layout() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col">
      {/* Topbar */}
      <header className="bg-primary text-white h-14 flex items-center px-6 shadow">
        <span className="font-bold text-lg tracking-wide text-accent">Aprendalia</span>
        <nav className="ml-10 flex gap-6 text-sm font-medium">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                isActive
                  ? 'text-accent border-b-2 border-accent pb-0.5'
                  : 'text-white/80 hover:text-white transition-colors'
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={() => navigate('/login')}
          className="ml-auto text-sm text-white/70 hover:text-white transition-colors"
        >
          Cerrar sesión
        </button>
      </header>

      {/* Page content */}
      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  )
}
