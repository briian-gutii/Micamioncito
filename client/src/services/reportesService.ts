/**
 * Servicio para los reportes analíticos de la Serie III.
 */

import api from './api';
import type { ClienteReporte, ResumenFinanciero } from '../types';

export const reportesService = {
  /** Consulta A: Clientes en El Progreso y Zacapa sin carga refrigerada */
  async clientesElProgresoZacapa(): Promise<ClienteReporte[]> {
    const { data } = await api.get<ClienteReporte[]>('/reportes/clientes-el-progreso-zacapa');
    return data;
  },

  /** Consulta B: Resumen financiero de enero 2018 */
  async resumenEnero2018(): Promise<ResumenFinanciero> {
    const { data } = await api.get<ResumenFinanciero>('/reportes/resumen-enero-2018');
    return data;
  },
};
