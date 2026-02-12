"""Modelos SQLAlchemy para el sistema Mi Camioncito."""

from app.models.catalogos import Region, DepartamentoGT, TipoCarga, TipoGasto
from app.models.vehiculos import Vehiculo
from app.models.personal import Conductor, Ayudante
from app.models.clientes import Cliente
from app.models.ordenes import OrdenServicio, OrdenAyudante, GastoOrden
from app.models.agenda import AgendaVehiculo, AgendaConductor, AgendaAyudante
from app.models.facturacion import Factura
from app.models.notificaciones import NotificacionEmail

__all__ = [
    "Region", "DepartamentoGT", "TipoCarga", "TipoGasto",
    "Vehiculo",
    "Conductor", "Ayudante",
    "Cliente",
    "OrdenServicio", "OrdenAyudante", "GastoOrden",
    "AgendaVehiculo", "AgendaConductor", "AgendaAyudante",
    "Factura",
    "NotificacionEmail",
]
