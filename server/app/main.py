"""Punto de entrada de la aplicación FastAPI — Mi Camioncito."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config.settings import settings
from app.routers import vehiculos, conductores, disponibilidad, catalogos, reportes

# Crear aplicación FastAPI
app = FastAPI(
    title="Mi Camioncito — API de Gestión de Transporte",
    description=(
        "API REST para la gestión integral de transporte de carga. "
        "Incluye gestión de flota vehicular, conductores, clientes, "
        "órdenes de servicio y reportes de disponibilidad."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registrar routers
app.include_router(vehiculos.router, prefix="/api")
app.include_router(conductores.router, prefix="/api")
app.include_router(disponibilidad.router, prefix="/api")
app.include_router(catalogos.router, prefix="/api")
app.include_router(reportes.router, prefix="/api")


@app.get("/", tags=["Raíz"])
async def raiz() -> dict[str, str]:
    """Endpoint raíz de la API."""
    return {
        "mensaje": "Bienvenido a la API de Mi Camioncito",
        "documentacion": "/docs",
        "version": "1.0.0",
    }


@app.get("/health", tags=["Salud"])
async def verificar_salud() -> dict[str, str]:
    """Verificar que la API está funcionando."""
    return {"estado": "activo"}
