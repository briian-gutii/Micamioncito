/**
 * Componente raíz de la aplicación con enrutamiento.
 */

import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import VehiculosPage from './pages/Vehiculos/VehiculosPage';
import ConductoresPage from './pages/Conductores/ConductoresPage';
import DisponibilidadPage from './pages/Disponibilidad/DisponibilidadPage';
import ReportesPage from './pages/Reportes/ReportesPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/vehiculos" element={<VehiculosPage />} />
        <Route path="/conductores" element={<ConductoresPage />} />
        <Route path="/disponibilidad" element={<DisponibilidadPage />} />
        <Route path="/reportes" element={<ReportesPage />} />
      </Route>
    </Routes>
  );
}
