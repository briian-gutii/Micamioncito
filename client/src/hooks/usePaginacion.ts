/**
 * Hook personalizado para manejo de paginación.
 */

import { useState, useCallback } from 'react';

interface UsePaginacionReturn {
  pagina: number;
  porPagina: number;
  irAPagina: (pagina: number) => void;
  paginaSiguiente: () => void;
  paginaAnterior: () => void;
  cambiarPorPagina: (cantidad: number) => void;
}

export function usePaginacion(
  paginaInicial: number = 1,
  porPaginaInicial: number = 10
): UsePaginacionReturn {
  const [pagina, setPagina] = useState(paginaInicial);
  const [porPagina, setPorPagina] = useState(porPaginaInicial);

  const irAPagina = useCallback((nuevaPagina: number) => {
    setPagina(Math.max(1, nuevaPagina));
  }, []);

  const paginaSiguiente = useCallback(() => {
    setPagina((prev) => prev + 1);
  }, []);

  const paginaAnterior = useCallback(() => {
    setPagina((prev) => Math.max(1, prev - 1));
  }, []);

  const cambiarPorPagina = useCallback((cantidad: number) => {
    setPorPagina(cantidad);
    setPagina(1);
  }, []);

  return { pagina, porPagina, irAPagina, paginaSiguiente, paginaAnterior, cambiarPorPagina };
}
