/**
 * Componente reutilizable de paginación.
 */

interface PaginacionProps {
  pagina: number;
  totalPaginas: number;
  total: number;
  onCambiarPagina: (pagina: number) => void;
}

export default function Paginacion({ pagina, totalPaginas, total, onCambiarPagina }: PaginacionProps) {
  return (
    <div className="flex items-center justify-between mt-4 px-2">
      <p className="text-sm text-gray-600">
        Mostrando página <span className="font-medium">{pagina}</span> de{' '}
        <span className="font-medium">{totalPaginas}</span>{' '}
        ({total} registros)
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => onCambiarPagina(pagina - 1)}
          disabled={pagina <= 1}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
        >
          Anterior
        </button>
        <button
          onClick={() => onCambiarPagina(pagina + 1)}
          disabled={pagina >= totalPaginas}
          className="px-3 py-1.5 text-sm border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
