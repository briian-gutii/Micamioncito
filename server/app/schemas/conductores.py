"""Schemas Pydantic v2 para conductores."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field, ConfigDict, EmailStr


EstadoConductor = Literal["disponible", "en_servicio", "vacaciones", "inactivo"]
TipoLicencia = Literal["A", "B", "C", "M"]


class ConductorBase(BaseModel):
    """Campos comunes de conductor."""

    nombre: str = Field(..., min_length=1, max_length=100, description="Nombre del conductor")
    apellido: str = Field(..., min_length=1, max_length=100, description="Apellido del conductor")
    dpi: str = Field(..., min_length=13, max_length=20, description="DPI (Documento Personal de Identificación)")
    numero_licencia: str = Field(..., min_length=1, max_length=50, description="Número de licencia de conducir")
    tipo_licencia: TipoLicencia = Field(..., description="Tipo de licencia: A, B, C o M")
    telefono: str | None = Field(None, max_length=20, description="Teléfono de contacto")
    email: str | None = Field(None, max_length=150, description="Correo electrónico")
    estado: EstadoConductor = Field(default="disponible", description="Estado del conductor")


class ConductorCreate(ConductorBase):
    """Schema para crear un conductor."""
    pass


class ConductorUpdate(BaseModel):
    """Schema para actualizar un conductor (todos los campos opcionales)."""

    nombre: str | None = Field(None, min_length=1, max_length=100)
    apellido: str | None = Field(None, min_length=1, max_length=100)
    dpi: str | None = Field(None, min_length=13, max_length=20)
    numero_licencia: str | None = Field(None, min_length=1, max_length=50)
    tipo_licencia: TipoLicencia | None = None
    telefono: str | None = Field(None, max_length=20)
    email: str | None = Field(None, max_length=150)
    estado: EstadoConductor | None = None


class ConductorResponse(ConductorBase):
    """Schema de respuesta de conductor."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    activo: bool
    fecha_registro: datetime


class ConductorListResponse(BaseModel):
    """Respuesta paginada de conductores."""

    items: list[ConductorResponse]
    total: int
    pagina: int
    por_pagina: int
    total_paginas: int
