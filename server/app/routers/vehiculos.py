"""Endpoints API REST para la gestión de vehículos."""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.models.catalogos import TipoCarga, DepartamentoGT
from app.schemas.vehiculos import (
    VehiculoCreate,
    VehiculoUpdate,
    VehiculoResponse,
    VehiculoListResponse,
)
from app.services import vehiculo_service

router = APIRouter(prefix="/vehiculos", tags=["Vehículos"])


@router.get("/", response_model=VehiculoListResponse)
async def listar_vehiculos(
    pagina: int = Query(1, ge=1, description="Número de página"),
    por_pagina: int = Query(10, ge=1, le=100, description="Registros por página"),
    busqueda: str | None = Query(None, description="Buscar por placa, marca o modelo"),
    estado: str | None = Query(None, description="Filtrar por estado"),
    tipo_carga_id: int | None = Query(None, description="Filtrar por tipo de carga"),
    db: Session = Depends(get_db),
) -> VehiculoListResponse:
    """Obtener listado paginado de vehículos con filtros opcionales."""
    return vehiculo_service.obtener_vehiculos(
        db=db,
        pagina=pagina,
        por_pagina=por_pagina,
        busqueda=busqueda,
        estado=estado,
        tipo_carga_id=tipo_carga_id,
    )


@router.get("/{vehiculo_id}", response_model=VehiculoResponse)
async def obtener_vehiculo(
    vehiculo_id: int,
    db: Session = Depends(get_db),
) -> VehiculoResponse:
    """Obtener un vehículo por su ID."""
    vehiculo = vehiculo_service.obtener_vehiculo_por_id(db, vehiculo_id)
    if not vehiculo:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")

    tipo_carga = db.query(TipoCarga).filter(TipoCarga.id == vehiculo.tipo_carga_id).first()
    ubicacion = db.query(DepartamentoGT).filter(DepartamentoGT.id == vehiculo.ubicacion_actual_depto_id).first()

    response = VehiculoResponse.model_validate(vehiculo)
    response.tipo_carga_nombre = tipo_carga.nombre if tipo_carga else None
    response.ubicacion_nombre = ubicacion.nombre if ubicacion else None
    return response


@router.post("/", response_model=VehiculoResponse, status_code=201)
async def crear_vehiculo(
    datos: VehiculoCreate,
    db: Session = Depends(get_db),
) -> VehiculoResponse:
    """Crear un nuevo vehículo."""
    # Validar que exista el tipo de carga
    tipo_carga = db.query(TipoCarga).filter(TipoCarga.id == datos.tipo_carga_id).first()
    if not tipo_carga:
        raise HTTPException(status_code=400, detail="Tipo de carga no válido")

    # Validar que exista el departamento
    depto = db.query(DepartamentoGT).filter(DepartamentoGT.id == datos.ubicacion_actual_depto_id).first()
    if not depto:
        raise HTTPException(status_code=400, detail="Departamento no válido")

    vehiculo = vehiculo_service.crear_vehiculo(db, datos)
    response = VehiculoResponse.model_validate(vehiculo)
    response.tipo_carga_nombre = tipo_carga.nombre
    response.ubicacion_nombre = depto.nombre
    return response


@router.put("/{vehiculo_id}", response_model=VehiculoResponse)
async def actualizar_vehiculo(
    vehiculo_id: int,
    datos: VehiculoUpdate,
    db: Session = Depends(get_db),
) -> VehiculoResponse:
    """Actualizar un vehículo existente."""
    vehiculo = vehiculo_service.actualizar_vehiculo(db, vehiculo_id, datos)
    if not vehiculo:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")

    tipo_carga = db.query(TipoCarga).filter(TipoCarga.id == vehiculo.tipo_carga_id).first()
    ubicacion = db.query(DepartamentoGT).filter(DepartamentoGT.id == vehiculo.ubicacion_actual_depto_id).first()

    response = VehiculoResponse.model_validate(vehiculo)
    response.tipo_carga_nombre = tipo_carga.nombre if tipo_carga else None
    response.ubicacion_nombre = ubicacion.nombre if ubicacion else None
    return response


@router.delete("/{vehiculo_id}", status_code=204)
async def eliminar_vehiculo(
    vehiculo_id: int,
    db: Session = Depends(get_db),
) -> None:
    """Eliminar un vehículo (eliminación lógica)."""
    eliminado = vehiculo_service.eliminar_vehiculo(db, vehiculo_id)
    if not eliminado:
        raise HTTPException(status_code=404, detail="Vehículo no encontrado")
