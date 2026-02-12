"""Modelos ORM para tablas de catálogos."""

from sqlalchemy import Integer, String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.config.database import Base


class Region(Base):
    """Regiones geográficas de Guatemala."""

    __tablename__ = "regiones"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    descripcion: Mapped[str | None] = mapped_column(String(255), default=None)

    # Relación con departamentos
    departamentos: Mapped[list["DepartamentoGT"]] = relationship(back_populates="region")


class DepartamentoGT(Base):
    """Departamentos de Guatemala (22 departamentos)."""

    __tablename__ = "departamentos_gt"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    region_id: Mapped[int] = mapped_column(ForeignKey("regiones.id"), nullable=False)

    # Relaciones
    region: Mapped["Region"] = relationship(back_populates="departamentos")


class TipoCarga(Base):
    """Tipos de carga: refrigerado, mudanza, paquetería, carga general."""

    __tablename__ = "tipos_carga"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    descripcion: Mapped[str | None] = mapped_column(String(255), default=None)


class TipoGasto(Base):
    """Tipos de gasto operativo: peaje, aceite, viáticos, combustible, etc."""

    __tablename__ = "tipos_gasto"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    nombre: Mapped[str] = mapped_column(String(100), nullable=False)
    descripcion: Mapped[str | None] = mapped_column(String(255), default=None)
