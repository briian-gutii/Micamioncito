/**
 * Página principal de gestión de conductores con CRUD completo.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Conductor, ConductorFormData, ConductorListResponse } from '../../types';
import { conductoresService } from '../../services/conductoresService';
import { usePaginacion } from '../../hooks/usePaginacion';
import Paginacion from '../../components/Paginacion';
import BarraBusqueda from '../../components/BarraBusqueda';
import BadgeEstado from '../../components/BadgeEstado';
import Modal from '../../components/Modal';
import FormularioConductor from './FormularioConductor';

export default function ConductoresPage() {
  const [datos, setDatos] = useState<ConductorListResponse | null>(null);
  const [cargando, setCargando] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [error, setError] = useState('');

  // Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [conductorEditar, setConductorEditar] = useState<Conductor | null>(null);
  const [guardando, setGuardando] = useState(false);

  const { pagina, porPagina, irAPagina } = usePaginacion();

  const cargarConductores = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const resultado = await conductoresService.listar({
        pagina,
        por_pagina: porPagina,
        busqueda: busqueda || undefined,
        estado: filtroEstado || undefined,
      });
      setDatos(resultado);
    } catch {
      setError('Error al cargar los conductores. Verifique la conexión con el servidor.');
    } finally {
      setCargando(false);
    }
  }, [pagina, porPagina, busqueda, filtroEstado]);

  useEffect(() => {
    cargarConductores();
  }, [cargarConductores]);

  const manejarBusqueda = useCallback((termino: string) => {
    setBusqueda(termino);
    irAPagina(1);
  }, [irAPagina]);

  const abrirCrear = () => {
    setConductorEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (conductor: Conductor) => {
    setConductorEditar(conductor);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setConductorEditar(null);
  };

  const guardarConductor = async (formData: ConductorFormData) => {
    setGuardando(true);
    try {
      if (conductorEditar) {
        await conductoresService.actualizar(conductorEditar.id, formData);
      } else {
        await conductoresService.crear(formData);
      }
      cerrarModal();
      cargarConductores();
    } catch {
      setError('Error al guardar el conductor.');
    } finally {
      setGuardando(false);
    }
  };

  const eliminarConductor = async (id: number) => {
    if (!window.confirm('¿Está seguro de eliminar este conductor?')) return;
    try {
      await conductoresService.eliminar(id);
      cargarConductores();
    } catch {
      setError('Error al eliminar el conductor.');
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Conductores</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de pilotos y personal de transporte</p>
        </div>
        <button
          onClick={abrirCrear}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Nuevo Conductor
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <BarraBusqueda
            placeholder="Buscar por nombre, DPI o licencia..."
            onBuscar={manejarBusqueda}
          />
        </div>
        <select
          value={filtroEstado}
          onChange={(e) => { setFiltroEstado(e.target.value); irAPagina(1); }}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Todos los estados</option>
          <option value="disponible">Disponible</option>
          <option value="en_servicio">En Servicio</option>
          <option value="vacaciones">Vacaciones</option>
          <option value="inactivo">Inactivo</option>
        </select>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Tabla */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        {cargando ? (
          <div className="p-8 text-center text-gray-500">Cargando conductores...</div>
        ) : datos && datos.items.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Nombre</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">DPI</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Licencia</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Tipo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Teléfono</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Email</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Estado</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {datos.items.map((conductor) => (
                    <tr key={conductor.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium">
                        {conductor.nombre} {conductor.apellido}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{conductor.dpi}</td>
                      <td className="px-4 py-3">{conductor.numero_licencia}</td>
                      <td className="px-4 py-3">{conductor.tipo_licencia}</td>
                      <td className="px-4 py-3">{conductor.telefono || '—'}</td>
                      <td className="px-4 py-3 text-xs">{conductor.email || '—'}</td>
                      <td className="px-4 py-3">
                        <BadgeEstado estado={conductor.estado} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => abrirEditar(conductor)}
                          className="text-blue-600 hover:text-blue-800 text-sm mr-3"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => eliminarConductor(conductor.id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-gray-200">
              <Paginacion
                pagina={datos.pagina}
                totalPaginas={datos.total_paginas}
                total={datos.total}
                onCambiarPagina={irAPagina}
              />
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-gray-500">
            No se encontraron conductores.
          </div>
        )}
      </div>

      {/* Modal de creación/edición */}
      <Modal
        abierto={modalAbierto}
        onCerrar={cerrarModal}
        titulo={conductorEditar ? 'Editar Conductor' : 'Nuevo Conductor'}
      >
        <FormularioConductor
          datosIniciales={conductorEditar ? {
            nombre: conductorEditar.nombre,
            apellido: conductorEditar.apellido,
            dpi: conductorEditar.dpi,
            numero_licencia: conductorEditar.numero_licencia,
            tipo_licencia: conductorEditar.tipo_licencia,
            telefono: conductorEditar.telefono || '',
            email: conductorEditar.email || '',
            estado: conductorEditar.estado,
          } : undefined}
          onGuardar={guardarConductor}
          onCancelar={cerrarModal}
          cargando={guardando}
        />
      </Modal>
    </div>
  );
}
