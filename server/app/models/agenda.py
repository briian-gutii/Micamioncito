"""Modelos ORM para agenda/disponibilidad de recursos."""

from datetime import date

from sqlalchemy import Integer, Date, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column

from app.config.database import Base


class AgendaVehiculo(Base):
    """Agenda de reservas de vehículos."""

    __tablename__ = "agenda_vehiculos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    vehiculo_id: Mapped[int] = mapped_column(ForeignKey("vehiculos.id"), nullable=False)
    fecha_inicio: Mapped[date] = mapped_column(Date, nullable=False)
    fecha_fin: Mapped[date] = mapped_column(Date, nullable=False)
    orden_id: Mapped[int | None] = mapped_column(ForeignKey("ordenes_servicio.id"), default=None)
    estado: Mapped[str] = mapped_column(
        Enum("reservado", "en_curso", "completado", "cancelado", name="estado_agenda"),
        default="reservado",
    )


class AgendaConductor(Base):
    """Agenda de reservas de conductores."""

    __tablename__ = "agenda_conductores"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    conductor_id: Mapped[int] = mapped_column(ForeignKey("conductores.id"), nullable=False)
    fecha_inicio: Mapped[date] = mapped_column(Date, nullable=False)
    fecha_fin: Mapped[date] = mapped_column(Date, nullable=False)
    orden_id: Mapped[int | None] = mapped_column(ForeignKey("ordenes_servicio.id"), default=None)
    estado: Mapped[str] = mapped_column(
        Enum("reservado", "en_curso", "completado", "cancelado", name="estado_agenda_cond"),
        default="reservado",
    )


class AgendaAyudante(Base):
    """Agenda de reservas de ayudantes."""

    __tablename__ = "agenda_ayudantes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    ayudante_id: Mapped[int] = mapped_column(ForeignKey("ayudantes.id"), nullable=False)
    fecha_inicio: Mapped[date] = mapped_column(Date, nullable=False)
    fecha_fin: Mapped[date] = mapped_column(Date, nullable=False)
    orden_id: Mapped[int | None] = mapped_column(ForeignKey("ordenes_servicio.id"), default=None)
    estado: Mapped[str] = mapped_column(
        Enum("reservado", "en_curso", "completado", "cancelado", name="estado_agenda_ayu"),
        default="reservado",
    )
