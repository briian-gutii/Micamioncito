/**
 * Componente reutilizable de barra de búsqueda con debounce.
 */

import { useState, useEffect, useRef } from 'react';

interface BarraBusquedaProps {
  placeholder?: string;
  onBuscar: (termino: string) => void;
  valorInicial?: string;
}

export default function BarraBusqueda({
  placeholder = 'Buscar...',
  onBuscar,
  valorInicial = '',
}: BarraBusquedaProps) {
  const [valor, setValor] = useState(valorInicial);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      onBuscar(valor);
    }, 400);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [valor, onBuscar]);

  return (
    <div className="relative">
      <input
        type="text"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
      />
      <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔍</span>
    </div>
  );
}
