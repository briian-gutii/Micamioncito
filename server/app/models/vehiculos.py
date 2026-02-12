"""Modelo ORM para vehículos de la flota."""

from datetime import date

from sqlalchemy import Integer, String, Numeric, Boolean, Date, Enum, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.config.database import Base


class Vehiculo(Base):
    """Registro de vehículos de la flota con características técnicas y operativas."""

    __tablename__ = "vehiculos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    placa: Mapped[str] = mapped_column(String(20), unique=True, nullable=False)
    marca: Mapped[str] = mapped_column(String(50), nullable=False)
    modelo: Mapped[str] = mapped_column(String(50), nullable=False)
    anio: Mapped[int] = mapped_column(Integer, nullable=False)
    capacidad_m3: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    consumo_km_por_litro: Mapped[float] = mapped_column(Numeric(10, 2), nullable=False)
    costo_depreciacion_por_km: Mapped[float] = mapped_column(Numeric(10, 4), nullable=False)
    tipo_carga_id: Mapped[int] = mapped_column(ForeignKey("tipos_carga.id"), nullable=False)
    estado: Mapped[str] = mapped_column(
        Enum("disponible", "en_servicio", "en_mantenimiento", "fuera_de_servicio",
             name="estado_vehiculo"),
        default="disponible",
        nullable=False,
    )
    ubicacion_actual_depto_id: Mapped[int] = mapped_column(
        ForeignKey("departamentos_gt.id"), nullable=False
    )
    fecha_registro: Mapped[date] = mapped_column(Date, default=date.today, nullable=False)
    activo: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    # Relaciones
    tipo_carga: Mapped["TipoCarga"] = relationship("TipoCarga")
    ubicacion: Mapped["DepartamentoGT"] = relationship("DepartamentoGT")

    from app.models.catalogos import TipoCarga, DepartamentoGT
