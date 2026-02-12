"""Modelos ORM para órdenes de servicio y gastos."""

from datetime import datetime, date

from sqlalchemy import (
    Integer, String, Numeric, Boolean, DateTime, Date, Enum, Text, ForeignKey,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class OrdenServicio(Base):
    """Órdenes de servicio de transporte con costos calculados."""

    __tablename__ = "ordenes_servicio"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    cliente_id: Mapped[int] = mapped_column(ForeignKey("clientes.id"), nullable=False)
    vehiculo_id: Mapped[int | None] = mapped_column(ForeignKey("vehiculos.id"), default=None)
    conductor_id: Mapped[int | None] = mapped_column(ForeignKey("conductores.id"), default=None)
    tipo_carga_id: Mapped[int] = mapped_column(ForeignKey("tipos_carga.id"), nullable=False)
    fecha_solicitud: Mapped[datetime] = mapped_column(DateTime, default=datetime.now)
    fecha_inicio_servicio: Mapped[date] = mapped_column(Date, nullable=False)
    fecha_fin_servicio: Mapped[date] = mapped_column(Date, nullable=False)
    direccion_recogida: Mapped[str] = mapped_column(String(300), nullable=False)
    departamento_recogida_id: Mapped[int] = mapped_column(
        ForeignKey("departamentos_gt.id"), nullable=False
    )
    direccion_entrega: Mapped[str] = mapped_column(String(300), nullable=False)
    departamento_entrega_id: Mapped[int] = mapped_column(
        ForeignKey("departamentos_gt.id"), nullable=False
    )
    distancia_km: Mapped[float] = mapped_column(Numeric(10, 2), default=0.00)
    costo_combustible: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    costo_depreciacion: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    costo_viaticos: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    costo_gastos_adicionales: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    subtotal: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    porcentaje_cargo_cliente: Mapped[float] = mapped_column(Numeric(5, 2), default=0.00)
    total_cliente: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    requiere_documentacion: Mapped[bool] = mapped_column(Boolean, default=False)
    documentacion_descripcion: Mapped[str | None] = mapped_column(Text, default=None)
    estado: Mapped[str] = mapped_column(
        Enum("cotizacion", "confirmada", "en_transito", "completada", "facturada", "cancelada",
             name="estado_orden"),
        default="cotizacion",
    )
    fecha_creacion: Mapped[datetime] = mapped_column(DateTime, default=datetime.now)
    fecha_actualizacion: Mapped[datetime] = mapped_column(DateTime, default=datetime.now, onupdate=datetime.now)


class OrdenAyudante(Base):
    """Relación muchos-a-muchos entre órdenes y ayudantes."""

    __tablename__ = "ordenes_ayudantes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    orden_id: Mapped[int] = mapped_column(ForeignKey("ordenes_servicio.id"), nullable=False)
    ayudante_id: Mapped[int] = mapped_column(ForeignKey("ayudantes.id"), nullable=False)
    viatico_asignado: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)


class GastoOrden(Base):
    """Registro detallado de gastos operativos por orden de servicio."""

    __tablename__ = "gastos_orden"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    orden_id: Mapped[int] = mapped_column(ForeignKey("ordenes_servicio.id"), nullable=False)
    tipo_gasto_id: Mapped[int] = mapped_column(ForeignKey("tipos_gasto.id"), nullable=False)
    descripcion: Mapped[str | None] = mapped_column(String(300), default=None)
    monto: Mapped[float] = mapped_column(Numeric(18, 2), nullable=False)
    fecha: Mapped[date] = mapped_column(Date, nullable=False)
