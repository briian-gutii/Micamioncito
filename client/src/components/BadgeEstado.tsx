/**
 * Badge visual para estados de vehículos, conductores, etc.
 */

interface BadgeEstadoProps {
  estado: string;
  disponible?: boolean;
}

const coloresEstado: Record<string, string> = {
  disponible: 'bg-green-100 text-green-800',
  en_servicio: 'bg-blue-100 text-blue-800',
  en_mantenimiento: 'bg-yellow-100 text-yellow-800',
  fuera_de_servicio: 'bg-red-100 text-red-800',
  vacaciones: 'bg-purple-100 text-purple-800',
  inactivo: 'bg-gray-100 text-gray-800',
};

const etiquetasEstado: Record<string, string> = {
  disponible: 'Disponible',
  en_servicio: 'En Servicio',
  en_mantenimiento: 'En Mantenimiento',
  fuera_de_servicio: 'Fuera de Servicio',
  vacaciones: 'Vacaciones',
  inactivo: 'Inactivo',
};

export default function BadgeEstado({ estado, disponible }: BadgeEstadoProps) {
  // Si se pasa el prop disponible, usar colores de disponibilidad
  if (disponible !== undefined) {
    const clase = disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
    const texto = disponible ? 'Disponible' : 'Ocupado';
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${clase}`}>
        {texto}
      </span>
    );
  }

  const clase = coloresEstado[estado] || 'bg-gray-100 text-gray-800';
  const texto = etiquetasEstado[estado] || estado;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${clase}`}>
      {texto}
    </span>
  );
}
