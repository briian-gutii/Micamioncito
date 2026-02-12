"""Endpoint API REST para el reporte de disponibilidad."""

from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.disponibilidad import DisponibilidadResponse
from app.services import disponibilidad_service

router = APIRouter(prefix="/disponibilidad", tags=["Disponibilidad"])


@router.get("/", response_model=DisponibilidadResponse)
async def consultar_disponibilidad(
    fecha_inicio: date = Query(..., description="Fecha de inicio del rango"),
    fecha_fin: date = Query(..., description="Fecha de fin del rango"),
    tipo_carga_id: int | None = Query(None, description="Filtrar por tipo de carga"),
    region_id: int | None = Query(None, description="Filtrar por región"),
    db: Session = Depends(get_db),
) -> DisponibilidadResponse:
    """
    Consultar la disponibilidad de vehículos y conductores en un rango de fechas.

    Muestra qué recursos están disponibles y cuáles están ocupados,
    verificando que no existan traslapes en la agenda.
    """
    # Validar que fecha_fin >= fecha_inicio
    if fecha_fin < fecha_inicio:
        raise HTTPException(
            status_code=400,
            detail="La fecha de fin debe ser igual o posterior a la fecha de inicio",
        )

    return disponibilidad_service.consultar_disponibilidad(
        db=db,
        fecha_inicio=fecha_inicio,
        fecha_fin=fecha_fin,
        tipo_carga_id=tipo_carga_id,
        region_id=region_id,
    )
