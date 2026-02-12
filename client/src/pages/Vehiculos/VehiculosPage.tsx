/**
 * Página principal de gestión de vehículos con CRUD completo.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Vehiculo, VehiculoFormData, VehiculoListResponse } from '../../types';
import { vehiculosService } from '../../services/vehiculosService';
import { usePaginacion } from '../../hooks/usePaginacion';
import Paginacion from '../../components/Paginacion';
import BarraBusqueda from '../../components/BarraBusqueda';
import BadgeEstado from '../../components/BadgeEstado';
import Modal from '../../components/Modal';
import FormularioVehiculo from './FormularioVehiculo';

export default function VehiculosPage() {
  const [datos, setDatos] = useState<VehiculoListResponse | null>(null);
  const [cargando, setCargando] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [error, setError] = useState('');

  // Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [vehiculoEditar, setVehiculoEditar] = useState<Vehiculo | null>(null);
  const [guardando, setGuardando] = useState(false);

  const { pagina, porPagina, irAPagina } = usePaginacion();

  const cargarVehiculos = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const resultado = await vehiculosService.listar({
        pagina,
        por_pagina: porPagina,
        busqueda: busqueda || undefined,
        estado: filtroEstado || undefined,
      });
      setDatos(resultado);
    } catch {
      setError('Error al cargar los vehículos. Verifique la conexión con el servidor.');
    } finally {
      setCargando(false);
    }
  }, [pagina, porPagina, busqueda, filtroEstado]);

  useEffect(() => {
    cargarVehiculos();
  }, [cargarVehiculos]);

  const manejarBusqueda = useCallback((termino: string) => {
    setBusqueda(termino);
    irAPagina(1);
  }, [irAPagina]);

  const abrirCrear = () => {
    setVehiculoEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (vehiculo: Vehiculo) => {
    setVehiculoEditar(vehiculo);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setVehiculoEditar(null);
  };

  const guardarVehiculo = async (formData: VehiculoFormData) => {
    setGuardando(true);
    try {
      if (vehiculoEditar) {
        await vehiculosService.actualizar(vehiculoEditar.id, formData);
      } else {
        await vehiculosService.crear(formData);
      }
      cerrarModal();
      cargarVehiculos();
    } catch {
      setError('Error al guardar el vehículo.');
    } finally {
      setGuardando(false);
    }
  };

  const eliminarVehiculo = async (id: number) => {
    if (!window.confirm('¿Está seguro de eliminar este vehículo?')) return;
    try {
      await vehiculosService.eliminar(id);
      cargarVehiculos();
    } catch {
      setError('Error al eliminar el vehículo.');
    }
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vehículos</h1>
          <p className="text-sm text-gray-500 mt-1">Gestión de la flota vehicular</p>
        </div>
        <button
          onClick={abrirCrear}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Nuevo Vehículo
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <BarraBusqueda
            placeholder="Buscar por placa, marca o modelo..."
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
          <option value="en_mantenimiento">En Mantenimiento</option>
          <option value="fuera_de_servicio">Fuera de Servicio</option>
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
          <div className="p-8 text-center text-gray-500">Cargando vehículos...</div>
        ) : datos && datos.items.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Placa</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Marca / Modelo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Año</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Capacidad</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Consumo</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Tipo Carga</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Ubicación</th>
                    <th className="px-4 py-3 text-left font-medium text-gray-600">Estado</th>
                    <th className="px-4 py-3 text-right font-medium text-gray-600">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {datos.items.map((vehiculo) => (
                    <tr key={vehiculo.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-mono font-medium">{vehiculo.placa}</td>
                      <td className="px-4 py-3">
                        {vehiculo.marca} <span className="text-gray-500">{vehiculo.modelo}</span>
                      </td>
                      <td className="px-4 py-3">{vehiculo.anio}</td>
                      <td className="px-4 py-3">{vehiculo.capacidad_m3} m³</td>
                      <td className="px-4 py-3">{vehiculo.consumo_km_por_litro} km/l</td>
                      <td className="px-4 py-3">{vehiculo.tipo_carga_nombre}</td>
                      <td className="px-4 py-3">{vehiculo.ubicacion_nombre}</td>
                      <td className="px-4 py-3">
                        <BadgeEstado estado={vehiculo.estado} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => abrirEditar(vehiculo)}
                          className="text-blue-600 hover:text-blue-800 text-sm mr-3"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => eliminarVehiculo(vehiculo.id)}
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
            No se encontraron vehículos.
          </div>
        )}
      </div>

      {/* Modal de creación/edición */}
      <Modal
        abierto={modalAbierto}
        onCerrar={cerrarModal}
        titulo={vehiculoEditar ? 'Editar Vehículo' : 'Nuevo Vehículo'}
      >
        <FormularioVehiculo
          datosIniciales={vehiculoEditar ? {
            placa: vehiculoEditar.placa,
            marca: vehiculoEditar.marca,
            modelo: vehiculoEditar.modelo,
            anio: vehiculoEditar.anio,
            capacidad_m3: vehiculoEditar.capacidad_m3,
            consumo_km_por_litro: vehiculoEditar.consumo_km_por_litro,
            costo_depreciacion_por_km: vehiculoEditar.costo_depreciacion_por_km,
            tipo_carga_id: vehiculoEditar.tipo_carga_id,
            estado: vehiculoEditar.estado,
            ubicacion_actual_depto_id: vehiculoEditar.ubicacion_actual_depto_id,
          } : undefined}
          onGuardar={guardarVehiculo}
          onCancelar={cerrarModal}
          cargando={guardando}
        />
      </Modal>
    </div>
  );
}
