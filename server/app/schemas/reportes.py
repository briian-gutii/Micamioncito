"""Schemas Pydantic v2 para los reportes de la Serie III."""

from pydantic import BaseModel, Field


class ClienteReporte(BaseModel):
    """Cliente que cumple los criterios de la Consulta A."""

    nit: str = Field(..., description="NIT del cliente")
    nombre: str = Field(..., description="Nombre del cliente")
    telefono: str | None = Field(None, description="Teléfono de contacto")
    email: str | None = Field(None, description="Correo electrónico")


class ResumenFinanciero(BaseModel):
    """Resumen financiero de enero 2018 (Consulta B)."""

    total_gastos: float = Field(..., description="Suma total de gastos operativos")
    total_facturado: float = Field(..., description="Suma total facturado")
    cantidad_servicios: int = Field(..., description="Número de servicios facturados")
    promedio_por_servicio: float = Field(..., description="Promedio facturado por servicio")
    ganancia: float = Field(..., description="Ganancia (facturado - gastos)")
