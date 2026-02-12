/**
 * Página de Consultas SQL — Serie III del examen.
 * Muestra los resultados de dos consultas analíticas sobre la base de datos.
 */

import { useState, useEffect } from 'react';
import type { ClienteReporte, ResumenFinanciero } from '../../types';
import { reportesService } from '../../services/reportesService';

/** Formatea un valor numérico como moneda guatemalteca */
function formatoQuetzales(valor: number): string {
  return `Q ${valor.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ReportesPage() {
  // Estado para Consulta A
  const [clientes, setClientes] = useState<ClienteReporte[]>([]);
  const [cargandoA, setCargandoA] = useState(true);
  const [errorA, setErrorA] = useState('');

  // Estado para Consulta B
  const [resumen, setResumen] = useState<ResumenFinanciero | null>(null);
  const [cargandoB, setCargandoB] = useState(true);
  const [errorB, setErrorB] = useState('');

  // Cargar ambas consultas al montar el componente
  useEffect(() => {
    const cargarConsultaA = async () => {
      try {
        const data = await reportesService.clientesElProgresoZacapa();
        setClientes(data);
      } catch {
        setErrorA('Error al cargar la Consulta A. Verifique la conexión con el servidor.');
      } finally {
        setCargandoA(false);
      }
    };

    const cargarConsultaB = async () => {
      try {
        const data = await reportesService.resumenEnero2018();
        setResumen(data);
      } catch {
        setErrorB('Error al cargar la Consulta B. Verifique la conexión con el servidor.');
      } finally {
        setCargandoB(false);
      }
    };

    cargarConsultaA();
    cargarConsultaB();
  }, []);

  return (
    <div>
      {/* Encabezado */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Consultas SQL — Serie III</h1>
        <p className="text-sm text-gray-500 mt-1">
          Resultados de las consultas analíticas sobre la base de datos de transporte
        </p>
      </div>

      {/* ===================== CONSULTA A ===================== */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-6">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="font-semibold text-gray-800 text-lg">Consulta A</h2>
          <p className="text-sm text-gray-500 mt-1">
            Clientes que utilizaron transporte en los departamentos de <strong>El Progreso</strong> y{' '}
            <strong>Zacapa</strong>, pero que <strong>nunca</strong> transportaron productos refrigerados.
          </p>
        </div>

        {cargandoA && (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">
            Cargando resultados...
          </div>
        )}

        {errorA && (
          <div className="px-6 py-4">
            <p className="text-red-600 text-sm">{errorA}</p>
          </div>
        )}

        {!cargandoA && !errorA && (
          <>
            <div className="px-6 py-3 bg-blue-50 border-b border-blue-100">
              <span className="text-sm text-blue-700 font-medium">
                {clientes.length} cliente{clientes.length !== 1 ? 's' : ''} encontrado{clientes.length !== 1 ? 's' : ''}
              </span>
            </div>

            {clientes.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-400 text-sm">
                No se encontraron clientes que cumplan con los criterios.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-gray-600">NIT</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600">Nombre</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600">Teléfono</th>
                      <th className="px-4 py-3 text-left font-medium text-gray-600">Email</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {clientes.map((cliente, idx) => (
                      <tr key={idx} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-mono font-medium">{cliente.nit}</td>
                        <td className="px-4 py-3">{cliente.nombre}</td>
                        <td className="px-4 py-3">{cliente.telefono || '—'}</td>
                        <td className="px-4 py-3">{cliente.email || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>

      {/* ===================== CONSULTA B ===================== */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="font-semibold text-gray-800 text-lg">Consulta B</h2>
          <p className="text-sm text-gray-500 mt-1">
            Resumen financiero del mes de <strong>enero 2018</strong>: total de gastos, total facturado,
            promedio por servicio y ganancia.
          </p>
        </div>

        {cargandoB && (
          <div className="px-6 py-8 text-center text-gray-500 text-sm">
            Cargando resultados...
          </div>
        )}

        {errorB && (
          <div className="px-6 py-4">
            <p className="text-red-600 text-sm">{errorB}</p>
          </div>
        )}

        {!cargandoB && !errorB && resumen && (
          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Total Gastos */}
              <div className="bg-red-50 rounded-xl border border-red-200 p-4 text-center">
                <p className="text-xs text-red-600 font-medium mb-1">Total Gastos</p>
                <p className="text-xl font-bold text-red-700">
                  {formatoQuetzales(resumen.total_gastos)}
                </p>
              </div>

              {/* Total Facturado */}
              <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 text-center">
                <p className="text-xs text-blue-600 font-medium mb-1">Total Facturado</p>
                <p className="text-xl font-bold text-blue-700">
                  {formatoQuetzales(resumen.total_facturado)}
                </p>
              </div>

              {/* Cantidad Servicios */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <p className="text-xs text-gray-500 font-medium mb-1">Cantidad Servicios</p>
                <p className="text-xl font-bold text-gray-900">
                  {resumen.cantidad_servicios}
                </p>
              </div>

              {/* Promedio por Servicio */}
              <div className="bg-purple-50 rounded-xl border border-purple-200 p-4 text-center">
                <p className="text-xs text-purple-600 font-medium mb-1">Promedio por Servicio</p>
                <p className="text-xl font-bold text-purple-700">
                  {formatoQuetzales(resumen.promedio_por_servicio)}
                </p>
              </div>

              {/* Ganancia */}
              <div className="bg-green-50 rounded-xl border border-green-200 p-4 text-center">
                <p className="text-xs text-green-600 font-medium mb-1">Ganancia</p>
                <p className="text-xl font-bold text-green-700">
                  {formatoQuetzales(resumen.ganancia)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
