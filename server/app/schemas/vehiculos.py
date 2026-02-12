"""Schemas Pydantic v2 para vehículos."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict


# --- Schemas de catálogos auxiliares ---

class TipoCargaResponse(BaseModel):
    """Respuesta de tipo de carga."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    descripcion: str | None = None


class DepartamentoResponse(BaseModel):
    """Respuesta de departamento."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str


# --- Schemas de Vehículos ---

EstadoVehiculo = Literal["disponible", "en_servicio", "en_mantenimiento", "fuera_de_servicio"]


class VehiculoBase(BaseModel):
    """Campos comunes de vehículo para creación y edición."""

    placa: str = Field(..., min_length=1, max_length=20, description="Placa del vehículo")
    marca: str = Field(..., min_length=1, max_length=50, description="Marca del vehículo")
    modelo: str = Field(..., min_length=1, max_length=50, description="Modelo del vehículo")
    anio: int = Field(..., ge=1990, le=2030, description="Año del vehículo")
    capacidad_m3: float = Field(..., gt=0, description="Capacidad en metros cúbicos")
    consumo_km_por_litro: float = Field(..., gt=0, description="Consumo en km por litro")
    costo_depreciacion_por_km: float = Field(..., ge=0, description="Costo de depreciación por km")
    tipo_carga_id: int = Field(..., description="ID del tipo de carga")
    estado: EstadoVehiculo = Field(default="disponible", description="Estado operativo")
    ubicacion_actual_depto_id: int = Field(..., description="ID del departamento de ubicación actual")


class VehiculoCreate(VehiculoBase):
    """Schema para crear un vehículo."""
    pass


class VehiculoUpdate(BaseModel):
    """Schema para actualizar un vehículo (todos los campos opcionales)."""

    placa: str | None = Field(None, min_length=1, max_length=20)
    marca: str | None = Field(None, min_length=1, max_length=50)
    modelo: str | None = Field(None, min_length=1, max_length=50)
    anio: int | None = Field(None, ge=1990, le=2030)
    capacidad_m3: float | None = Field(None, gt=0)
    consumo_km_por_litro: float | None = Field(None, gt=0)
    costo_depreciacion_por_km: float | None = Field(None, ge=0)
    tipo_carga_id: int | None = None
    estado: EstadoVehiculo | None = None
    ubicacion_actual_depto_id: int | None = None


class VehiculoResponse(VehiculoBase):
    """Schema de respuesta de vehículo."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    fecha_registro: date
    activo: bool
    tipo_carga_nombre: str | None = None
    ubicacion_nombre: str | None = None


class VehiculoListResponse(BaseModel):
    """Respuesta paginada de vehículos."""

    items: list[VehiculoResponse]
    total: int
    pagina: int
    por_pagina: int
    total_paginas: int
