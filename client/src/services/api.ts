/**
 * Cliente HTTP centralizado con Axios para comunicación con la API.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Interceptor de respuesta para manejo centralizado de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const mensaje = error.response.data?.detail || 'Error en el servidor';
      console.error(`Error API [${error.response.status}]:`, mensaje);
    } else if (error.request) {
      console.error('Error de red: No se pudo conectar con el servidor');
    }
    return Promise.reject(error);
  }
);

export default api;
