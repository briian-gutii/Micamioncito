"""Endpoints API REST para la gestión de conductores."""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.conductores import (
    ConductorCreate,
    ConductorUpdate,
    ConductorResponse,
    ConductorListResponse,
)
from app.services import conductor_service

router = APIRouter(prefix="/conductores", tags=["Conductores"])


@router.get("/", response_model=ConductorListResponse)
async def listar_conductores(
    pagina: int = Query(1, ge=1, description="Número de página"),
    por_pagina: int = Query(10, ge=1, le=100, description="Registros por página"),
    busqueda: str | None = Query(None, description="Buscar por nombre, apellido, DPI o licencia"),
    estado: str | None = Query(None, description="Filtrar por estado"),
    db: Session = Depends(get_db),
) -> ConductorListResponse:
    """Obtener listado paginado de conductores con filtros opcionales."""
    return conductor_service.obtener_conductores(
        db=db,
        pagina=pagina,
        por_pagina=por_pagina,
        busqueda=busqueda,
        estado=estado,
    )


@router.get("/{conductor_id}", response_model=ConductorResponse)
async def obtener_conductor(
    conductor_id: int,
    db: Session = Depends(get_db),
) -> ConductorResponse:
    """Obtener un conductor por su ID."""
    conductor = conductor_service.obtener_conductor_por_id(db, conductor_id)
    if not conductor:
        raise HTTPException(status_code=404, detail="Conductor no encontrado")
    return ConductorResponse.model_validate(conductor)


@router.post("/", response_model=ConductorResponse, status_code=201)
async def crear_conductor(
    datos: ConductorCreate,
    db: Session = Depends(get_db),
) -> ConductorResponse:
    """Crear un nuevo conductor."""
    conductor = conductor_service.crear_conductor(db, datos)
    return ConductorResponse.model_validate(conductor)


@router.put("/{conductor_id}", response_model=ConductorResponse)
async def actualizar_conductor(
    conductor_id: int,
    datos: ConductorUpdate,
    db: Session = Depends(get_db),
) -> ConductorResponse:
    """Actualizar un conductor existente."""
    conductor = conductor_service.actualizar_conductor(db, conductor_id, datos)
    if not conductor:
        raise HTTPException(status_code=404, detail="Conductor no encontrado")
    return ConductorResponse.model_validate(conductor)


@router.delete("/{conductor_id}", status_code=204)
async def eliminar_conductor(
    conductor_id: int,
    db: Session = Depends(get_db),
) -> None:
    """Eliminar un conductor (eliminación lógica)."""
    eliminado = conductor_service.eliminar_conductor(db, conductor_id)
    if not eliminado:
        raise HTTPException(status_code=404, detail="Conductor no encontrado")
