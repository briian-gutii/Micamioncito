/**
 * Servicio para consultas de catálogos.
 */

import api from './api';
import type { TipoCarga, Region, Departamento } from '../types';

export const catalogosService = {
  /** Obtener tipos de carga */
  async tiposCarga(): Promise<TipoCarga[]> {
    const { data } = await api.get<TipoCarga[]>('/catalogos/tipos-carga');
    return data;
  },

  /** Obtener regiones */
  async regiones(): Promise<Region[]> {
    const { data } = await api.get<Region[]>('/catalogos/regiones');
    return data;
  },

  /** Obtener departamentos */
  async departamentos(): Promise<Departamento[]> {
    const { data } = await api.get<Departamento[]>('/catalogos/departamentos');
    return data;
  },
};
