/**
 * Formulario reutilizable para crear/editar vehículos.
 */

import { useState, useEffect } from 'react';
import type { VehiculoFormData, EstadoVehiculo, TipoCarga, Departamento } from '../../types';
import { catalogosService } from '../../services/catalogosService';

interface FormularioVehiculoProps {
  datosIniciales?: Partial<VehiculoFormData>;
  onGuardar: (datos: VehiculoFormData) => void;
  onCancelar: () => void;
  cargando?: boolean;
}

const estadosVehiculo: { valor: EstadoVehiculo; etiqueta: string }[] = [
  { valor: 'disponible', etiqueta: 'Disponible' },
  { valor: 'en_servicio', etiqueta: 'En Servicio' },
  { valor: 'en_mantenimiento', etiqueta: 'En Mantenimiento' },
  { valor: 'fuera_de_servicio', etiqueta: 'Fuera de Servicio' },
];

export default function FormularioVehiculo({
  datosIniciales,
  onGuardar,
  onCancelar,
  cargando = false,
}: FormularioVehiculoProps) {
  const [tiposCarga, setTiposCarga] = useState<TipoCarga[]>([]);
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [errores, setErrores] = useState<Record<string, string>>({});

  const [formulario, setFormulario] = useState<VehiculoFormData>({
    placa: datosIniciales?.placa || '',
    marca: datosIniciales?.marca || '',
    modelo: datosIniciales?.modelo || '',
    anio: datosIniciales?.anio || new Date().getFullYear(),
    capacidad_m3: datosIniciales?.capacidad_m3 || 0,
    consumo_km_por_litro: datosIniciales?.consumo_km_por_litro || 0,
    costo_depreciacion_por_km: datosIniciales?.costo_depreciacion_por_km || 0,
    tipo_carga_id: datosIniciales?.tipo_carga_id || 1,
    estado: datosIniciales?.estado || 'disponible',
    ubicacion_actual_depto_id: datosIniciales?.ubicacion_actual_depto_id || 1,
  });

  // Cargar catálogos
  useEffect(() => {
    const cargar = async () => {
      const [tipos, deptos] = await Promise.all([
        catalogosService.tiposCarga(),
        catalogosService.departamentos(),
      ]);
      setTiposCarga(tipos);
      setDepartamentos(deptos);
    };
    cargar();
  }, []);

  const cambiarCampo = (campo: keyof VehiculoFormData, valor: string | number) => {
    setFormulario((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => ({ ...prev, [campo]: '' }));
  };

  const validar = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formulario.placa.trim()) nuevosErrores.placa = 'La placa es requerida';
    if (!formulario.marca.trim()) nuevosErrores.marca = 'La marca es requerida';
    if (!formulario.modelo.trim()) nuevosErrores.modelo = 'El modelo es requerido';
    if (formulario.anio < 1990 || formulario.anio > 2030)
      nuevosErrores.anio = 'El año debe estar entre 1990 y 2030';
    if (formulario.capacidad_m3 <= 0)
      nuevosErrores.capacidad_m3 = 'La capacidad debe ser mayor a 0';
    if (formulario.consumo_km_por_litro <= 0)
      nuevosErrores.consumo_km_por_litro = 'El consumo debe ser mayor a 0';
    if (formulario.costo_depreciacion_por_km < 0)
      nuevosErrores.costo_depreciacion_por_km = 'El costo no puede ser negativo';

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validar()) {
      onGuardar(formulario);
    }
  };

  return (
    <form onSubmit={manejarSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Placa */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Placa *</label>
          <input
            type="text"
            value={formulario.placa}
            onChange={(e) => cambiarCampo('placa', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.placa ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="P-001ABC"
          />
          {errores.placa && <p className="text-red-500 text-xs mt-1">{errores.placa}</p>}
        </div>

        {/* Marca */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Marca *</label>
          <input
            type="text"
            value={formulario.marca}
            onChange={(e) => cambiarCampo('marca', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.marca ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Hino"
          />
          {errores.marca && <p className="text-red-500 text-xs mt-1">{errores.marca}</p>}
        </div>

        {/* Modelo */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Modelo *</label>
          <input
            type="text"
            value={formulario.modelo}
            onChange={(e) => cambiarCampo('modelo', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.modelo ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="500 Series"
          />
          {errores.modelo && <p className="text-red-500 text-xs mt-1">{errores.modelo}</p>}
        </div>

        {/* Año */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Año *</label>
          <input
            type="number"
            value={formulario.anio}
            onChange={(e) => cambiarCampo('anio', parseInt(e.target.value) || 0)}
            min={1990}
            max={2030}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.anio ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errores.anio && <p className="text-red-500 text-xs mt-1">{errores.anio}</p>}
        </div>

        {/* Capacidad m³ */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Capacidad (m³) *</label>
          <input
            type="number"
            value={formulario.capacidad_m3}
            onChange={(e) => cambiarCampo('capacidad_m3', parseFloat(e.target.value) || 0)}
            step="0.01"
            min="0.01"
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.capacidad_m3 ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errores.capacidad_m3 && <p className="text-red-500 text-xs mt-1">{errores.capacidad_m3}</p>}
        </div>

        {/* Consumo km/l */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Consumo (km/l) *</label>
          <input
            type="number"
            value={formulario.consumo_km_por_litro}
            onChange={(e) => cambiarCampo('consumo_km_por_litro', parseFloat(e.target.value) || 0)}
            step="0.01"
            min="0.01"
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.consumo_km_por_litro ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errores.consumo_km_por_litro && <p className="text-red-500 text-xs mt-1">{errores.consumo_km_por_litro}</p>}
        </div>

        {/* Costo depreciación/km */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Depreciación/km (Q) *</label>
          <input
            type="number"
            value={formulario.costo_depreciacion_por_km}
            onChange={(e) => cambiarCampo('costo_depreciacion_por_km', parseFloat(e.target.value) || 0)}
            step="0.0001"
            min="0"
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.costo_depreciacion_por_km ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errores.costo_depreciacion_por_km && <p className="text-red-500 text-xs mt-1">{errores.costo_depreciacion_por_km}</p>}
        </div>

        {/* Tipo de carga */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Carga *</label>
          <select
            value={formulario.tipo_carga_id}
            onChange={(e) => cambiarCampo('tipo_carga_id', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            {tiposCarga.map((tc) => (
              <option key={tc.id} value={tc.id}>{tc.nombre}</option>
            ))}
          </select>
        </div>

        {/* Estado */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            value={formulario.estado}
            onChange={(e) => cambiarCampo('estado', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            {estadosVehiculo.map((est) => (
              <option key={est.valor} value={est.valor}>{est.etiqueta}</option>
            ))}
          </select>
        </div>

        {/* Ubicación actual */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación Actual *</label>
          <select
            value={formulario.ubicacion_actual_depto_id}
            onChange={(e) => cambiarCampo('ubicacion_actual_depto_id', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            {departamentos.map((d) => (
              <option key={d.id} value={d.id}>{d.nombre}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Botones */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancelar}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={cargando}
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {cargando ? 'Guardando...' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}
