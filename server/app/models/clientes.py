"""Modelo ORM para clientes."""

from datetime import datetime

from sqlalchemy import Integer, String, Numeric, Boolean, DateTime, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class Cliente(Base):
    """Registro de clientes con NIT, datos de contacto y porcentaje de cargo."""

    __tablename__ = "clientes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nit: Mapped[str] = mapped_column(String(20), unique=True, nullable=False)
    nombre: Mapped[str] = mapped_column(String(150), nullable=False)
    razon_social: Mapped[str | None] = mapped_column(String(200), default=None)
    telefono: Mapped[str | None] = mapped_column(String(20), default=None)
    email: Mapped[str | None] = mapped_column(String(150), default=None)
    direccion: Mapped[str | None] = mapped_column(Text, default=None)
    porcentaje_cargo: Mapped[float] = mapped_column(
        Numeric(5, 2), default=0.00, nullable=False
    )
    activo: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    fecha_registro: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.now, nullable=False
    )
