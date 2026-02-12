/**
 * Página de inicio / Dashboard.
 */

import { Link } from 'react-router-dom';

const modulos = [
  {
    titulo: 'Vehículos',
    descripcion: 'Gestionar la flota vehicular: registro, edición y consulta de unidades.',
    ruta: '/vehiculos',
    icono: '🚛',
    color: 'bg-blue-50 border-blue-200 hover:border-blue-400',
  },
  {
    titulo: 'Conductores',
    descripcion: 'Administrar pilotos y su información: licencias, contacto y estado.',
    ruta: '/conductores',
    icono: '👤',
    color: 'bg-green-50 border-green-200 hover:border-green-400',
  },
  {
    titulo: 'Disponibilidad',
    descripcion: 'Consultar disponibilidad de vehículos y pilotos por rango de fechas.',
    ruta: '/disponibilidad',
    icono: '📅',
    color: 'bg-purple-50 border-purple-200 hover:border-purple-400',
  },
];

export default function Inicio() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Bienvenido a Mi Camioncito
        </h1>
        <p className="mt-2 text-gray-600">
          Sistema integral de gestión de transporte de carga — Guatemala
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modulos.map((modulo) => (
          <Link
            key={modulo.ruta}
            to={modulo.ruta}
            className={`block p-6 rounded-xl border-2 transition-all ${modulo.color}`}
          >
            <div className="text-3xl mb-3">{modulo.icono}</div>
            <h2 className="text-lg font-semibold text-gray-900">{modulo.titulo}</h2>
            <p className="mt-1 text-sm text-gray-600">{modulo.descripcion}</p>
          </Link>
        ))}
      </div>

      <div className="mt-10 p-6 bg-white rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Acerca del Sistema
        </h3>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>• <strong>Gestión de Flota:</strong> CRUD completo de vehículos con filtros y paginación</li>
          <li>• <strong>Gestión de Pilotos:</strong> CRUD completo de conductores con validaciones</li>
          <li>• <strong>Reporte de Disponibilidad:</strong> Verificación de traslape de agendas</li>
        </ul>
      </div>
    </div>
  );
}
