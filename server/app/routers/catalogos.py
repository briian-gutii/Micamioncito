"""Endpoints API REST para catálogos (tipos de carga, regiones, departamentos)."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.models.catalogos import TipoCarga, TipoGasto, Region, DepartamentoGT
from app.schemas.catalogos import (
    TipoCargaResponse,
    TipoGastoResponse,
    RegionResponse,
    DepartamentoResponse,
)

router = APIRouter(prefix="/catalogos", tags=["Catálogos"])


@router.get("/tipos-carga", response_model=list[TipoCargaResponse])
async def listar_tipos_carga(db: Session = Depends(get_db)) -> list[TipoCargaResponse]:
    """Obtener todos los tipos de carga."""
    tipos = db.query(TipoCarga).all()
    return [TipoCargaResponse.model_validate(t) for t in tipos]


@router.get("/tipos-gasto", response_model=list[TipoGastoResponse])
async def listar_tipos_gasto(db: Session = Depends(get_db)) -> list[TipoGastoResponse]:
    """Obtener todos los tipos de gasto."""
    tipos = db.query(TipoGasto).all()
    return [TipoGastoResponse.model_validate(t) for t in tipos]


@router.get("/regiones", response_model=list[RegionResponse])
async def listar_regiones(db: Session = Depends(get_db)) -> list[RegionResponse]:
    """Obtener todas las regiones de Guatemala."""
    regiones = db.query(Region).all()
    return [RegionResponse.model_validate(r) for r in regiones]


@router.get("/departamentos", response_model=list[DepartamentoResponse])
async def listar_departamentos(db: Session = Depends(get_db)) -> list[DepartamentoResponse]:
    """Obtener todos los departamentos de Guatemala."""
    departamentos = db.query(DepartamentoGT).all()
    resultado = []
    for d in departamentos:
        region = db.query(Region).filter(Region.id == d.region_id).first()
        item = DepartamentoResponse(
            id=d.id,
            nombre=d.nombre,
            region_id=d.region_id,
            region_nombre=region.nombre if region else None,
        )
        resultado.append(item)
    return resultado
