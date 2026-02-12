/**
 * Layout principal de la aplicación con navegación lateral.
 */

import { NavLink, Outlet } from 'react-router-dom';

const enlacesNav = [
  { ruta: '/', etiqueta: 'Inicio', icono: '🏠' },
  { ruta: '/vehiculos', etiqueta: 'Vehículos', icono: '🚛' },
  { ruta: '/conductores', etiqueta: 'Conductores', icono: '👤' },
  { ruta: '/disponibilidad', etiqueta: 'Disponibilidad', icono: '📅' },
  { ruta: '/reportes', etiqueta: 'Reportes SQL', icono: '📊' },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra superior */}
      <header className="bg-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            🚛 Mi Camioncito — Gestión de Transporte
          </h1>
          <span className="text-sm text-blue-200">v1.0</span>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Navegación lateral */}
        <nav className="w-56 bg-white border-r border-gray-200 shadow-sm hidden md:block">
          <ul className="py-4">
            {enlacesNav.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink
                  to={enlace.ruta}
                  end={enlace.ruta === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  <span>{enlace.icono}</span>
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Navegación móvil */}
        <nav className="md:hidden bg-white border-b border-gray-200 w-full fixed bottom-0 z-10">
          <ul className="flex justify-around py-2">
            {enlacesNav.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink
                  to={enlace.ruta}
                  end={enlace.ruta === '/'}
                  className={({ isActive }) =>
                    `flex flex-col items-center text-xs ${
                      isActive ? 'text-blue-700' : 'text-gray-500'
                    }`
                  }
                >
                  <span className="text-lg">{enlace.icono}</span>
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contenido principal */}
        <main className="flex-1 p-6 pb-20 md:pb-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
