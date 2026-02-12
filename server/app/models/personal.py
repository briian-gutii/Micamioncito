"""Modelos ORM para conductores y ayudantes."""

from datetime import datetime

from sqlalchemy import Integer, String, Boolean, DateTime, Enum
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class Conductor(Base):
    """Registro de conductores/pilotos con datos de identificación y licencia."""

    __tablename__ = "conductores"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    apellido: Mapped[str] = mapped_column(String(100), nullable=False)
    dpi: Mapped[str] = mapped_column(String(20), unique=True, nullable=False)
    numero_licencia: Mapped[str] = mapped_column(String(50), unique=True, nullable=False)
    tipo_licencia: Mapped[str] = mapped_column(String(10), nullable=False)
    telefono: Mapped[str | None] = mapped_column(String(20), default=None)
    email: Mapped[str | None] = mapped_column(String(150), default=None)
    estado: Mapped[str] = mapped_column(
        Enum("disponible", "en_servicio", "vacaciones", "inactivo",
             name="estado_conductor"),
        default="disponible",
        nullable=False,
    )
    activo: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    fecha_registro: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.now, nullable=False
    )


class Ayudante(Base):
    """Registro de ayudantes de transporte."""

    __tablename__ = "ayudantes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    apellido: Mapped[str] = mapped_column(String(100), nullable=False)
    dpi: Mapped[str] = mapped_column(String(20), unique=True, nullable=False)
    telefono: Mapped[str | None] = mapped_column(String(20), default=None)
    estado: Mapped[str] = mapped_column(
        Enum("disponible", "en_servicio", "vacaciones", "inactivo",
             name="estado_ayudante"),
        default="disponible",
        nullable=False,
    )
    activo: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    fecha_registro: Mapped[datetime] = mapped_column(
        DateTime, default=datetime.now, nullable=False
    )
