/**
 * Tipos e interfaces TypeScript para el sistema Mi Camioncito.
 * Estos tipos corresponden a los schemas Pydantic del backend.
 */

// === CATÁLOGOS ===

export interface TipoCarga {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface TipoGasto {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface Region {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface Departamento {
  id: number;
  nombre: string;
  region_id: number;
  region_nombre: string | null;
}

// === VEHÍCULOS ===

export type EstadoVehiculo = 'disponible' | 'en_servicio' | 'en_mantenimiento' | 'fuera_de_servicio';

export interface Vehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  capacidad_m3: number;
  consumo_km_por_litro: number;
  costo_depreciacion_por_km: number;
  tipo_carga_id: number;
  estado: EstadoVehiculo;
  ubicacion_actual_depto_id: number;
  fecha_registro: string;
  activo: boolean;
  tipo_carga_nombre: string | null;
  ubicacion_nombre: string | null;
}

export interface VehiculoFormData {
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  capacidad_m3: number;
  consumo_km_por_litro: number;
  costo_depreciacion_por_km: number;
  tipo_carga_id: number;
  estado: EstadoVehiculo;
  ubicacion_actual_depto_id: number;
}

export interface VehiculoListResponse {
  items: Vehiculo[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}

// === CONDUCTORES ===

export type EstadoConductor = 'disponible' | 'en_servicio' | 'vacaciones' | 'inactivo';
export type TipoLicencia = 'A' | 'B' | 'C' | 'M';

export interface Conductor {
  id: number;
  nombre: string;
  apellido: string;
  dpi: string;
  numero_licencia: string;
  tipo_licencia: TipoLicencia;
  telefono: string | null;
  email: string | null;
  estado: EstadoConductor;
  activo: boolean;
  fecha_registro: string;
}

export interface ConductorFormData {
  nombre: string;
  apellido: string;
  dpi: string;
  numero_licencia: string;
  tipo_licencia: TipoLicencia;
  telefono: string;
  email: string;
  estado: EstadoConductor;
}

export interface ConductorListResponse {
  items: Conductor[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}

// === DISPONIBILIDAD ===

export interface VehiculoDisponibilidad {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  capacidad_m3: number;
  tipo_carga: string;
  ubicacion: string;
  estado: string;
  disponible: boolean;
}

export interface ConductorDisponibilidad {
  id: number;
  nombre: string;
  apellido: string;
  tipo_licencia: string;
  telefono: string | null;
  estado: string;
  disponible: boolean;
}

export interface DisponibilidadResponse {
  fecha_inicio: string;
  fecha_fin: string;
  vehiculos: VehiculoDisponibilidad[];
  conductores: ConductorDisponibilidad[];
  total_vehiculos: number;
  vehiculos_disponibles: number;
  total_conductores: number;
  conductores_disponibles: number;
}

// === PAGINACIÓN ===

export interface PaginationParams {
  pagina: number;
  por_pagina: number;
  busqueda?: string;
  estado?: string;
  tipo_carga_id?: number;
}

// === REPORTES SERIE III ===

export interface ClienteReporte {
  nit: string;
  nombre: string;
  telefono: string | null;
  email: string | null;
}

export interface ResumenFinanciero {
  total_gastos: number;
  total_facturado: number;
  cantidad_servicios: number;
  promedio_por_servicio: number;
  ganancia: number;
}
