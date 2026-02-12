"""Lógica de negocio para la gestión de vehículos."""

import math

from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.models.vehiculos import Vehiculo
from app.models.catalogos import TipoCarga, DepartamentoGT
from app.schemas.vehiculos import VehiculoCreate, VehiculoUpdate, VehiculoResponse, VehiculoListResponse


def obtener_vehiculos(
    db: Session,
    pagina: int = 1,
    por_pagina: int = 10,
    busqueda: str | None = None,
    estado: str | None = None,
    tipo_carga_id: int | None = None,
) -> VehiculoListResponse:
    """Obtener listado paginado de vehículos activos con filtros opcionales."""
    query = db.query(Vehiculo).filter(Vehiculo.activo == True)

    # Filtro por búsqueda (placa o marca)
    if busqueda:
        patron = f"%{busqueda}%"
        query = query.filter(
            or_(
                Vehiculo.placa.ilike(patron),
                Vehiculo.marca.ilike(patron),
                Vehiculo.modelo.ilike(patron),
            )
        )

    # Filtro por estado
    if estado:
        query = query.filter(Vehiculo.estado == estado)

    # Filtro por tipo de carga
    if tipo_carga_id:
        query = query.filter(Vehiculo.tipo_carga_id == tipo_carga_id)

    # Contar total
    total = query.count()
    total_paginas = math.ceil(total / por_pagina) if total > 0 else 1

    # Paginar
    vehiculos = query.offset((pagina - 1) * por_pagina).limit(por_pagina).all()

    # Construir respuesta con nombres de relaciones
    items = []
    for v in vehiculos:
        tipo_carga = db.query(TipoCarga).filter(TipoCarga.id == v.tipo_carga_id).first()
        ubicacion = db.query(DepartamentoGT).filter(DepartamentoGT.id == v.ubicacion_actual_depto_id).first()
        item = VehiculoResponse.model_validate(v)
        item.tipo_carga_nombre = tipo_carga.nombre if tipo_carga else None
        item.ubicacion_nombre = ubicacion.nombre if ubicacion else None
        items.append(item)

    return VehiculoListResponse(
        items=items,
        total=total,
        pagina=pagina,
        por_pagina=por_pagina,
        total_paginas=total_paginas,
    )


def obtener_vehiculo_por_id(db: Session, vehiculo_id: int) -> Vehiculo | None:
    """Obtener un vehículo por su ID."""
    return db.query(Vehiculo).filter(Vehiculo.id == vehiculo_id, Vehiculo.activo == True).first()


def crear_vehiculo(db: Session, datos: VehiculoCreate) -> Vehiculo:
    """Crear un nuevo vehículo."""
    vehiculo = Vehiculo(**datos.model_dump())
    db.add(vehiculo)
    db.commit()
    db.refresh(vehiculo)
    return vehiculo


def actualizar_vehiculo(db: Session, vehiculo_id: int, datos: VehiculoUpdate) -> Vehiculo | None:
    """Actualizar un vehículo existente."""
    vehiculo = obtener_vehiculo_por_id(db, vehiculo_id)
    if not vehiculo:
        return None

    # Solo actualizar campos proporcionados (no None)
    datos_dict = datos.model_dump(exclude_unset=True)
    for campo, valor in datos_dict.items():
        setattr(vehiculo, campo, valor)

    db.commit()
    db.refresh(vehiculo)
    return vehiculo


def eliminar_vehiculo(db: Session, vehiculo_id: int) -> bool:
    """Eliminación lógica de un vehículo (soft delete)."""
    vehiculo = obtener_vehiculo_por_id(db, vehiculo_id)
    if not vehiculo:
        return False

    vehiculo.activo = False
    db.commit()
    return True
