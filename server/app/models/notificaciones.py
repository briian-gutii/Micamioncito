"""Modelo ORM para notificaciones por correo electrónico."""

from datetime import datetime

from sqlalchemy import Integer, String, Text, DateTime, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class NotificacionEmail(Base):
    """Registro de notificaciones por correo electrónico enviadas a clientes."""

    __tablename__ = "notificaciones_email"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    orden_id: Mapped[int | None] = mapped_column(ForeignKey("ordenes_servicio.id"), default=None)
    cliente_id: Mapped[int] = mapped_column(ForeignKey("clientes.id"), nullable=False)
    tipo: Mapped[str] = mapped_column(String(50), nullable=False)
    asunto: Mapped[str] = mapped_column(String(300), nullable=False)
    cuerpo: Mapped[str] = mapped_column(Text, nullable=False)
    fecha_envio: Mapped[datetime | None] = mapped_column(DateTime, default=None)
    estado_envio: Mapped[str] = mapped_column(
        Enum("pendiente", "enviado", "fallido", name="estado_notificacion"),
        default="pendiente",
    )
