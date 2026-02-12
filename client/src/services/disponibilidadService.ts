/**
 * Servicio para consultas de disponibilidad.
 */

import api from './api';
import type { DisponibilidadResponse } from '../types';

interface DisponibilidadParams {
  fecha_inicio: string;
  fecha_fin: string;
  tipo_carga_id?: number;
  region_id?: number;
}

export const disponibilidadService = {
  /** Consultar disponibilidad de vehículos y conductores */
  async consultar(params: DisponibilidadParams): Promise<DisponibilidadResponse> {
    const { data } = await api.get<DisponibilidadResponse>('/disponibilidad', { params });
    return data;
  },
};
