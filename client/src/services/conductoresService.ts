/**
 * Servicio para operaciones CRUD de conductores.
 */

import api from './api';
import type { Conductor, ConductorFormData, ConductorListResponse, PaginationParams } from '../types';

export const conductoresService = {
  /** Obtener listado paginado de conductores */
  async listar(params: PaginationParams): Promise<ConductorListResponse> {
    const { data } = await api.get<ConductorListResponse>('/conductores', { params });
    return data;
  },

  /** Obtener un conductor por su ID */
  async obtenerPorId(id: number): Promise<Conductor> {
    const { data } = await api.get<Conductor>(`/conductores/${id}`);
    return data;
  },

  /** Crear un nuevo conductor */
  async crear(conductor: ConductorFormData): Promise<Conductor> {
    const { data } = await api.post<Conductor>('/conductores', conductor);
    return data;
  },

  /** Actualizar un conductor existente */
  async actualizar(id: number, conductor: Partial<ConductorFormData>): Promise<Conductor> {
    const { data } = await api.put<Conductor>(`/conductores/${id}`, conductor);
    return data;
  },

  /** Eliminar un conductor (eliminación lógica) */
  async eliminar(id: number): Promise<void> {
    await api.delete(`/conductores/${id}`);
  },
};
