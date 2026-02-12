/**
 * Utilidades de formateo para la aplicación.
 */

/** Formatear número como moneda guatemalteca (Quetzales) */
export function formatoMoneda(monto: number): string {
  return `Q${monto.toFixed(2)}`;
}

/** Formatear fecha ISO a formato legible */
export function formatoFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-GT', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
