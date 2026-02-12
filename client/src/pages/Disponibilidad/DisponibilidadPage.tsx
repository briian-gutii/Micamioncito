/**
 * Página de reporte de disponibilidad de vehículos y conductores.
 */

import { useState, useEffect } from 'react';
import type { DisponibilidadResponse, TipoCarga, Region } from '../../types';
import { disponibilidadService } from '../../services/disponibilidadService';
import { catalogosService } from '../../services/catalogosService';
import BadgeEstado from '../../components/BadgeEstado';

export default function DisponibilidadPage() {
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const [tipoCargaId, setTipoCargaId] = useState<number | undefined>();
  const [regionId, setRegionId] = useState<number | undefined>();

  const [tiposCarga, setTiposCarga] = useState<TipoCarga[]>([]);
  const [regiones, setRegiones] = useState<Region[]>([]);
  const [resultado, setResultado] = useState<DisponibilidadResponse | null>(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // Cargar catálogos
  useEffect(() => {
    const cargar = async () => {
      try {
        const [tipos, regs] = await Promise.all([
          catalogosService.tiposCarga(),
          catalogosService.regiones(),
        ]);
        setTiposCarga(tipos);
        setRegiones(regs);
      } catch {
        // Los catálogos no son críticos, se muestran sin filtros
      }
    };
    cargar();
  }, []);

  const consultar = async () => {
    if (!fechaInicio || !fechaFin) {
      setError('Debe seleccionar ambas fechas.');
      return;
    }
    if (fechaFin < fechaInicio) {
      setError('La fecha de fin debe ser posterior a la fecha de inicio.');
      return;
    }

    setCargando(true);
    setError('');
    try {
      const data = await disponibilidadService.consultar({
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
        tipo_carga_id: tipoCargaId,
        region_id: regionId,
      });
      setResultado(data);
    } catch {
      setError('Error al consultar la disponibilidad. Verifique la conexión.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reporte de Disponibilidad</h1>
        <p className="text-sm text-gray-500 mt-1">
          Consultar disponibilidad de vehículos y conductores por rango de fechas
        </p>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Parámetros de consulta</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Fecha inicio */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Fecha Inicio *</label>
            <input
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Fecha fin */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Fecha Fin *</label>
            <input
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Tipo de carga */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Tipo de Carga</label>
            <select
              value={tipoCargaId || ''}
              onChange={(e) => setTipoCargaId(e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Todos</option>
              {tiposCarga.map((tc) => (
                <option key={tc.id} value={tc.id}>{tc.nombre}</option>
              ))}
            </select>
          </div>

          {/* Región */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Región</label>
            <select
              value={regionId || ''}
              onChange={(e) => setRegionId(e.target.value ? parseInt(e.target.value) : undefined)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Todas</option>
              {regiones.map((r) => (
                <option key={r.id} value={r.id}>{r.nombre}</option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <p className="mt-3 text-red-600 text-sm">{error}</p>
        )}

        <button
          onClick={consultar}
          disabled={cargando}
          className="mt-4 px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {cargando ? 'Consultando...' : 'Consultar Disponibilidad'}
        </button>
      </div>

      {/* Resultados */}
      {resultado && (
        <div className="space-y-6">
          {/* Resumen */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{resultado.total_vehiculos}</p>
              <p className="text-xs text-gray-500">Total Vehículos</p>
            </div>
            <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
              <p className="text-2xl font-bold text-green-700">{resultado.vehiculos_disponibles}</p>
              <p className="text-xs text-green-600">Vehículos Disponibles</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{resultado.total_conductores}</p>
              <p className="text-xs text-gray-500">Total Conductores</p>
            </div>
            <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
              <p className="text-2xl font-bold text-green-700">{resultado.conductores_disponibles}</p>
              <p className="text-xs text-green-600">Conductores Disponibles</p>
            </div>
          </div>

          {/* Tabla de vehículos */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="font-semibold text-gray-800">Vehículos</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Placa</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Vehículo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Capacidad</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Tipo Carga</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Ubicación</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Disponibilidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {resultado.vehiculos.map((v) => (
                    <tr key={v.id} className={`transition-colors ${v.disponible ? 'hover:bg-green-50' : 'bg-red-50/30'}`}>
                      <td className="px-4 py-3 font-mono font-medium">{v.placa}</td>
                      <td className="px-4 py-3">{v.marca} {v.modelo}</td>
                      <td className="px-4 py-3">{v.capacidad_m3} m³</td>
                      <td className="px-4 py-3">{v.tipo_carga}</td>
                      <td className="px-4 py-3">{v.ubicacion}</td>
                      <td className="px-4 py-3">
                        <BadgeEstado estado="" disponible={v.disponible} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tabla de conductores */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="font-semibold text-gray-800">Conductores</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Nombre</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Tipo Licencia</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Teléfono</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Estado</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Disponibilidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {resultado.conductores.map((c) => (
                    <tr key={c.id} className={`transition-colors ${c.disponible ? 'hover:bg-green-50' : 'bg-red-50/30'}`}>
                      <td className="px-4 py-3 font-medium">{c.nombre} {c.apellido}</td>
                      <td className="px-4 py-3">{c.tipo_licencia}</td>
                      <td className="px-4 py-3">{c.telefono || '—'}</td>
                      <td className="px-4 py-3">
                        <BadgeEstado estado={c.estado} />
                      </td>
                      <td className="px-4 py-3">
                        <BadgeEstado estado="" disponible={c.disponible} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
