"""Endpoints API REST para los reportes analíticos de la Serie III."""

from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.reportes import ClienteReporte, ResumenFinanciero

router = APIRouter(prefix="/reportes", tags=["Reportes Serie III"])


@router.get(
    "/clientes-el-progreso-zacapa",
    response_model=list[ClienteReporte],
    summary="Consulta A — Clientes en El Progreso y Zacapa sin carga refrigerada",
)
async def clientes_el_progreso_zacapa(
    db: Session = Depends(get_db),
) -> list[ClienteReporte]:
    """
    Retorna los clientes que utilizaron transporte en los departamentos
    de El Progreso Y Zacapa, pero que NUNCA transportaron productos refrigerados.
    """
    sql = text("""
        SELECT DISTINCT c.nit, c.nombre, c.telefono, c.email
        FROM clientes c
        WHERE EXISTS (
            SELECT 1 FROM ordenes_servicio o1
            INNER JOIN departamentos_gt d1
                ON d1.id IN (o1.departamento_recogida_id, o1.departamento_entrega_id)
            WHERE o1.cliente_id = c.id
              AND d1.nombre = 'El Progreso'
              AND o1.estado NOT IN ('cancelada')
        )
        AND EXISTS (
            SELECT 1 FROM ordenes_servicio o2
            INNER JOIN departamentos_gt d2
                ON d2.id IN (o2.departamento_recogida_id, o2.departamento_entrega_id)
            WHERE o2.cliente_id = c.id
              AND d2.nombre = 'Zacapa'
              AND o2.estado NOT IN ('cancelada')
        )
        AND NOT EXISTS (
            SELECT 1 FROM ordenes_servicio o3
            INNER JOIN tipos_carga tc ON tc.id = o3.tipo_carga_id
            WHERE o3.cliente_id = c.id
              AND tc.nombre = 'Refrigerado'
        )
        ORDER BY c.nombre
    """)

    resultado = db.execute(sql)
    filas = resultado.mappings().all()

    return [
        ClienteReporte(
            nit=fila["nit"],
            nombre=fila["nombre"],
            telefono=fila["telefono"],
            email=fila["email"],
        )
        for fila in filas
    ]


@router.get(
    "/resumen-enero-2018",
    response_model=ResumenFinanciero,
    summary="Consulta B — Resumen financiero de enero 2018",
)
async def resumen_enero_2018(
    db: Session = Depends(get_db),
) -> ResumenFinanciero:
    """
    Retorna el total de gastos, total facturado, cantidad de servicios,
    promedio por servicio y ganancia del mes de enero de 2018.
    """
    sql = text("""
        SELECT
            ROUND(SUM(os.costo_combustible + os.costo_depreciacion
                      + os.costo_viaticos + os.costo_gastos_adicionales), 2) AS total_gastos,
            ROUND(SUM(f.total), 2) AS total_facturado,
            COUNT(f.id) AS cantidad_servicios,
            ROUND(AVG(f.total), 2) AS promedio_por_servicio,
            ROUND(SUM(f.total) - SUM(os.costo_combustible + os.costo_depreciacion
                      + os.costo_viaticos + os.costo_gastos_adicionales), 2) AS ganancia
        FROM ordenes_servicio os
        INNER JOIN facturas f ON f.orden_id = os.id
        WHERE f.fecha_emision >= '2018-01-01'
          AND f.fecha_emision <= '2018-01-31'
          AND f.estado != 'anulada'
    """)

    resultado = db.execute(sql)
    fila = resultado.mappings().first()

    # Si no hay datos, retornar valores en cero
    if not fila or fila["total_gastos"] is None:
        return ResumenFinanciero(
            total_gastos=0,
            total_facturado=0,
            cantidad_servicios=0,
            promedio_por_servicio=0,
            ganancia=0,
        )

    return ResumenFinanciero(
        total_gastos=float(fila["total_gastos"]),
        total_facturado=float(fila["total_facturado"]),
        cantidad_servicios=int(fila["cantidad_servicios"]),
        promedio_por_servicio=float(fila["promedio_por_servicio"]),
        ganancia=float(fila["ganancia"]),
    )
