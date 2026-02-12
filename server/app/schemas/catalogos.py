"""Schemas Pydantic v2 para catálogos."""

from pydantic import BaseModel, ConfigDict


class TipoCargaResponse(BaseModel):
    """Respuesta de tipo de carga."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    descripcion: str | None = None


class TipoGastoResponse(BaseModel):
    """Respuesta de tipo de gasto."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    descripcion: str | None = None


class RegionResponse(BaseModel):
    """Respuesta de región."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    descripcion: str | None = None


class DepartamentoResponse(BaseModel):
    """Respuesta de departamento."""
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    region_id: int
    region_nombre: str | None = None
