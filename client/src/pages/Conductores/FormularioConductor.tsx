/**
 * Formulario reutilizable para crear/editar conductores.
 */

import { useState } from 'react';
import type { ConductorFormData, EstadoConductor, TipoLicencia } from '../../types';

interface FormularioConductorProps {
  datosIniciales?: Partial<ConductorFormData>;
  onGuardar: (datos: ConductorFormData) => void;
  onCancelar: () => void;
  cargando?: boolean;
}

const tiposLicencia: { valor: TipoLicencia; etiqueta: string }[] = [
  { valor: 'A', etiqueta: 'Tipo A — Motocicletas' },
  { valor: 'B', etiqueta: 'Tipo B — Automóviles' },
  { valor: 'C', etiqueta: 'Tipo C — Vehículos pesados' },
  { valor: 'M', etiqueta: 'Tipo M — Maquinaria' },
];

const estadosConductor: { valor: EstadoConductor; etiqueta: string }[] = [
  { valor: 'disponible', etiqueta: 'Disponible' },
  { valor: 'en_servicio', etiqueta: 'En Servicio' },
  { valor: 'vacaciones', etiqueta: 'Vacaciones' },
  { valor: 'inactivo', etiqueta: 'Inactivo' },
];

export default function FormularioConductor({
  datosIniciales,
  onGuardar,
  onCancelar,
  cargando = false,
}: FormularioConductorProps) {
  const [errores, setErrores] = useState<Record<string, string>>({});

  const [formulario, setFormulario] = useState<ConductorFormData>({
    nombre: datosIniciales?.nombre || '',
    apellido: datosIniciales?.apellido || '',
    dpi: datosIniciales?.dpi || '',
    numero_licencia: datosIniciales?.numero_licencia || '',
    tipo_licencia: datosIniciales?.tipo_licencia || 'C',
    telefono: datosIniciales?.telefono || '',
    email: datosIniciales?.email || '',
    estado: datosIniciales?.estado || 'disponible',
  });

  const cambiarCampo = (campo: keyof ConductorFormData, valor: string) => {
    setFormulario((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => ({ ...prev, [campo]: '' }));
  };

  const validar = (): boolean => {
    const nuevosErrores: Record<string, string> = {};

    if (!formulario.nombre.trim()) nuevosErrores.nombre = 'El nombre es requerido';
    if (!formulario.apellido.trim()) nuevosErrores.apellido = 'El apellido es requerido';
    if (!formulario.dpi.trim()) {
      nuevosErrores.dpi = 'El DPI es requerido';
    } else if (formulario.dpi.length < 13) {
      nuevosErrores.dpi = 'El DPI debe tener al menos 13 caracteres';
    }
    if (!formulario.numero_licencia.trim())
      nuevosErrores.numero_licencia = 'El número de licencia es requerido';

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
        {/* Nombre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre *</label>
          <input
            type="text"
            value={formulario.nombre}
            onChange={(e) => cambiarCampo('nombre', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.nombre ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Carlos"
          />
          {errores.nombre && <p className="text-red-500 text-xs mt-1">{errores.nombre}</p>}
        </div>

        {/* Apellido */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Apellido *</label>
          <input
            type="text"
            value={formulario.apellido}
            onChange={(e) => cambiarCampo('apellido', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.apellido ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="López García"
          />
          {errores.apellido && <p className="text-red-500 text-xs mt-1">{errores.apellido}</p>}
        </div>

        {/* DPI */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">DPI *</label>
          <input
            type="text"
            value={formulario.dpi}
            onChange={(e) => cambiarCampo('dpi', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.dpi ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="1234567890101"
            maxLength={20}
          />
          {errores.dpi && <p className="text-red-500 text-xs mt-1">{errores.dpi}</p>}
        </div>

        {/* Número de Licencia */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">No. Licencia *</label>
          <input
            type="text"
            value={formulario.numero_licencia}
            onChange={(e) => cambiarCampo('numero_licencia', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 ${
              errores.numero_licencia ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="LIC-GT-00101"
          />
          {errores.numero_licencia && <p className="text-red-500 text-xs mt-1">{errores.numero_licencia}</p>}
        </div>

        {/* Tipo de Licencia */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Licencia *</label>
          <select
            value={formulario.tipo_licencia}
            onChange={(e) => cambiarCampo('tipo_licencia', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            {tiposLicencia.map((tl) => (
              <option key={tl.valor} value={tl.valor}>{tl.etiqueta}</option>
            ))}
          </select>
        </div>

        {/* Teléfono */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <input
            type="text"
            value={formulario.telefono}
            onChange={(e) => cambiarCampo('telefono', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            placeholder="5555-0101"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
          <input
            type="email"
            value={formulario.email}
            onChange={(e) => cambiarCampo('email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            placeholder="conductor@email.com"
          />
        </div>

        {/* Estado */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
          <select
            value={formulario.estado}
            onChange={(e) => cambiarCampo('estado', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
          >
            {estadosConductor.map((est) => (
              <option key={est.valor} value={est.valor}>{est.etiqueta}</option>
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
