"""Lógica de negocio para el reporte de disponibilidad."""

from datetime import date

from sqlalchemy import and_, or_
from sqlalchemy.orm import Session

from app.models.vehiculos import Vehiculo
from app.models.personal import Conductor
from app.models.catalogos import TipoCarga, DepartamentoGT
from app.models.agenda import AgendaVehiculo, AgendaConductor
from app.schemas.disponibilidad import (
    VehiculoDisponibilidad,
    ConductorDisponibilidad,
    DisponibilidadResponse,
)


def consultar_disponibilidad(
    db: Session,
    fecha_inicio: date,
    fecha_fin: date,
    tipo_carga_id: int | None = None,
    region_id: int | None = None,
) -> DisponibilidadResponse:
    """
    Consultar disponibilidad de vehículos y conductores en un rango de fechas.

    Un recurso NO está disponible si tiene alguna reserva en la agenda
    que se traslape con el rango solicitado y cuyo estado no sea 'cancelado' ni 'completado'.
    """

    # --- VEHÍCULOS ---
    query_vehiculos = db.query(Vehiculo).filter(Vehiculo.activo == True)

    if tipo_carga_id:
        query_vehiculos = query_vehiculos.filter(Vehiculo.tipo_carga_id == tipo_carga_id)

    if region_id:
        # Filtrar por región del departamento de ubicación actual
        deptos_region = db.query(DepartamentoGT.id).filter(
            DepartamentoGT.region_id == region_id
        ).subquery()
        query_vehiculos = query_vehiculos.filter(
            Vehiculo.ubicacion_actual_depto_id.in_(deptos_region)
        )

    vehiculos = query_vehiculos.all()

    # Obtener IDs de vehículos con reservas que se traslapan con el rango solicitado
    vehiculos_ocupados_ids = set(
        row[0] for row in db.query(AgendaVehiculo.vehiculo_id).filter(
            AgendaVehiculo.estado.in_(["reservado", "en_curso"]),
            # Condición de traslape: la reserva inicia antes de que termine el rango
            # Y la reserva termina después de que inicie el rango
            AgendaVehiculo.fecha_inicio <= fecha_fin,
            AgendaVehiculo.fecha_fin >= fecha_inicio,
        ).all()
    )

    vehiculos_disponibilidad: list[VehiculoDisponibilidad] = []
    vehiculos_disponibles_count = 0

    for v in vehiculos:
        tipo_carga = db.query(TipoCarga).filter(TipoCarga.id == v.tipo_carga_id).first()
        ubicacion = db.query(DepartamentoGT).filter(DepartamentoGT.id == v.ubicacion_actual_depto_id).first()
        disponible = v.id not in vehiculos_ocupados_ids and v.estado == "disponible"

        if disponible:
            vehiculos_disponibles_count += 1

        vehiculos_disponibilidad.append(VehiculoDisponibilidad(
            id=v.id,
            placa=v.placa,
            marca=v.marca,
            modelo=v.modelo,
            capacidad_m3=float(v.capacidad_m3),
            tipo_carga=tipo_carga.nombre if tipo_carga else "N/A",
            ubicacion=ubicacion.nombre if ubicacion else "N/A",
            estado=v.estado,
            disponible=disponible,
        ))

    # --- CONDUCTORES ---
    query_conductores = db.query(Conductor).filter(Conductor.activo == True)
    conductores = query_conductores.all()

    # Obtener IDs de conductores con reservas que se traslapan
    conductores_ocupados_ids = set(
        row[0] for row in db.query(AgendaConductor.conductor_id).filter(
            AgendaConductor.estado.in_(["reservado", "en_curso"]),
            AgendaConductor.fecha_inicio <= fecha_fin,
            AgendaConductor.fecha_fin >= fecha_inicio,
        ).all()
    )

    conductores_disponibilidad: list[ConductorDisponibilidad] = []
    conductores_disponibles_count = 0

    for c in conductores:
        disponible = c.id not in conductores_ocupados_ids and c.estado == "disponible"

        if disponible:
            conductores_disponibles_count += 1

        conductores_disponibilidad.append(ConductorDisponibilidad(
            id=c.id,
            nombre=c.nombre,
            apellido=c.apellido,
            tipo_licencia=c.tipo_licencia,
            telefono=c.telefono,
            estado=c.estado,
            disponible=disponible,
        ))

    return DisponibilidadResponse(
        fecha_inicio=fecha_inicio,
        fecha_fin=fecha_fin,
        vehiculos=vehiculos_disponibilidad,
        conductores=conductores_disponibilidad,
        total_vehiculos=len(vehiculos_disponibilidad),
        vehiculos_disponibles=vehiculos_disponibles_count,
        total_conductores=len(conductores_disponibilidad),
        conductores_disponibles=conductores_disponibles_count,
    )
