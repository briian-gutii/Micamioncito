"""Lógica de negocio para la gestión de conductores."""

import math

from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.models.personal import Conductor
from app.schemas.conductores import ConductorCreate, ConductorUpdate, ConductorResponse, ConductorListResponse


def obtener_conductores(
    db: Session,
    pagina: int = 1,
    por_pagina: int = 10,
    busqueda: str | None = None,
    estado: str | None = None,
) -> ConductorListResponse:
    """Obtener listado paginado de conductores activos con filtros."""
    query = db.query(Conductor).filter(Conductor.activo == True)

    # Filtro por búsqueda (nombre, apellido, DPI o licencia)
    if busqueda:
        patron = f"%{busqueda}%"
        query = query.filter(
            or_(
                Conductor.nombre.ilike(patron),
                Conductor.apellido.ilike(patron),
                Conductor.dpi.ilike(patron),
                Conductor.numero_licencia.ilike(patron),
            )
        )

    # Filtro por estado
    if estado:
        query = query.filter(Conductor.estado == estado)

    total = query.count()
    total_paginas = math.ceil(total / por_pagina) if total > 0 else 1

    conductores = query.offset((pagina - 1) * por_pagina).limit(por_pagina).all()

    items = [ConductorResponse.model_validate(c) for c in conductores]

    return ConductorListResponse(
        items=items,
        total=total,
        pagina=pagina,
        por_pagina=por_pagina,
        total_paginas=total_paginas,
    )


def obtener_conductor_por_id(db: Session, conductor_id: int) -> Conductor | None:
    """Obtener un conductor por su ID."""
    return db.query(Conductor).filter(Conductor.id == conductor_id, Conductor.activo == True).first()


def crear_conductor(db: Session, datos: ConductorCreate) -> Conductor:
    """Crear un nuevo conductor."""
    conductor = Conductor(**datos.model_dump())
    db.add(conductor)
    db.commit()
    db.refresh(conductor)
    return conductor


def actualizar_conductor(db: Session, conductor_id: int, datos: ConductorUpdate) -> Conductor | None:
    """Actualizar un conductor existente."""
    conductor = obtener_conductor_por_id(db, conductor_id)
    if not conductor:
        return None

    datos_dict = datos.model_dump(exclude_unset=True)
    for campo, valor in datos_dict.items():
        setattr(conductor, campo, valor)

    db.commit()
    db.refresh(conductor)
    return conductor


def eliminar_conductor(db: Session, conductor_id: int) -> bool:
    """Eliminación lógica de un conductor (soft delete)."""
    conductor = obtener_conductor_por_id(db, conductor_id)
    if not conductor:
        return False

    conductor.activo = False
    db.commit()
    return True
