"""Modelo ORM para facturas."""

from datetime import date

from sqlalchemy import Integer, String, Numeric, Date, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class Factura(Base):
    """Facturas emitidas vinculadas a órdenes de servicio completadas."""

    __tablename__ = "facturas"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    orden_id: Mapped[int] = mapped_column(ForeignKey("ordenes_servicio.id"), nullable=False)
    numero_factura: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    nit_cliente: Mapped[str] = mapped_column(String(20), nullable=False)
    nombre_cliente: Mapped[str] = mapped_column(String(200), nullable=False)
    fecha_emision: Mapped[date] = mapped_column(Date, nullable=False)
    subtotal: Mapped[float] = mapped_column(Numeric(18, 2), nullable=False)
    impuestos: Mapped[float] = mapped_column(Numeric(18, 2), default=0.00)
    total: Mapped[float] = mapped_column(Numeric(18, 2), nullable=False)
    estado: Mapped[str] = mapped_column(
        Enum("emitida", "pagada", "anulada", name="estado_factura"),
        default="emitida",
    )
