"""Schemas Pydantic v2 para el reporte de disponibilidad."""

from datetime import date

from pydantic import BaseModel, Field, ConfigDict


class DisponibilidadQuery(BaseModel):
    """Parámetros de consulta para el reporte de disponibilidad."""

    fecha_inicio: date = Field(..., description="Fecha de inicio del rango a consultar")
    fecha_fin: date = Field(..., description="Fecha de fin del rango a consultar")
    tipo_carga_id: int | None = Field(None, description="Filtrar vehículos por tipo de carga")
    region_id: int | None = Field(None, description="Filtrar por región geográfica")


class VehiculoDisponibilidad(BaseModel):
    """Información de disponibilidad de un vehículo."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    placa: str
    marca: str
    modelo: str
    capacidad_m3: float
    tipo_carga: str
    ubicacion: str
    estado: str
    disponible: bool


class ConductorDisponibilidad(BaseModel):
    """Información de disponibilidad de un conductor."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    apellido: str
    tipo_licencia: str
    telefono: str | None = None
    estado: str
    disponible: bool


class DisponibilidadResponse(BaseModel):
    """Respuesta del reporte de disponibilidad."""

    fecha_inicio: date
    fecha_fin: date
    vehiculos: list[VehiculoDisponibilidad]
    conductores: list[ConductorDisponibilidad]
    total_vehiculos: int
    vehiculos_disponibles: int
    total_conductores: int
    conductores_disponibles: int
