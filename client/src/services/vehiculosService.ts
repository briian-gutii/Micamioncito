/**
 * Servicio para operaciones CRUD de vehículos.
 */

import api from './api';
import type { Vehiculo, VehiculoFormData, VehiculoListResponse, PaginationParams } from '../types';

export const vehiculosService = {
  /** Obtener listado paginado de vehículos */
  async listar(params: PaginationParams): Promise<VehiculoListResponse> {
    const { data } = await api.get<VehiculoListResponse>('/vehiculos', { params });
    return data;
  },

  /** Obtener un vehículo por su ID */
  async obtenerPorId(id: number): Promise<Vehiculo> {
    const { data } = await api.get<Vehiculo>(`/vehiculos/${id}`);
    return data;
  },

  /** Crear un nuevo vehículo */
  async crear(vehiculo: VehiculoFormData): Promise<Vehiculo> {
    const { data } = await api.post<Vehiculo>('/vehiculos', vehiculo);
    return data;
  },

  /** Actualizar un vehículo existente */
  async actualizar(id: number, vehiculo: Partial<VehiculoFormData>): Promise<Vehiculo> {
    const { data } = await api.put<Vehiculo>(`/vehiculos/${id}`, vehiculo);
    return data;
  },

  /** Eliminar un vehículo (eliminación lógica) */
  async eliminar(id: number): Promise<void> {
    await api.delete(`/vehiculos/${id}`);
  },
};
