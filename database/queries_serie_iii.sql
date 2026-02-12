-- ============================================================================
-- SERIE III — Consultas SQL Avanzadas
-- Motor: MySQL 8.0+
-- Base de datos: mi_camioncito
-- ============================================================================

USE mi_camioncito;

-- ============================================================================
-- CONSULTA A
-- ============================================================================
-- Objetivo: Obtener los clientes que han utilizado servicios de transporte
--           en AMBOS departamentos (El Progreso Y Zacapa), pero que NUNCA
--           han transportado productos refrigerados en ningún servicio.
--
-- Lógica:
--   1. Identificar clientes con servicio en El Progreso (como recogida o entrega)
--   2. Identificar clientes con servicio en Zacapa (como recogida o entrega)
--   3. Intersectar ambos conjuntos (el cliente debe estar en AMBOS)
--   4. Excluir clientes que hayan tenido CUALQUIER servicio de tipo refrigerado
-- ============================================================================

SELECT DISTINCT
    c.nit                       AS 'NIT',
    c.nombre                    AS 'Nombre del Cliente',
    c.telefono                  AS 'Teléfono',
    c.email                     AS 'Correo Electrónico'
FROM clientes c
-- Condición 1: El cliente tiene al menos un servicio en El Progreso
-- (ya sea como punto de recogida o de entrega)
WHERE EXISTS (
    SELECT 1
    FROM ordenes_servicio o1
    INNER JOIN departamentos_gt d1
        ON d1.id IN (o1.departamento_recogida_id, o1.departamento_entrega_id)
    WHERE o1.cliente_id = c.id
      AND d1.nombre = 'El Progreso'
      AND o1.estado NOT IN ('cancelada')    -- Solo servicios válidos
)
-- Condición 2: El cliente tiene al menos un servicio en Zacapa
AND EXISTS (
    SELECT 1
    FROM ordenes_servicio o2
    INNER JOIN departamentos_gt d2
        ON d2.id IN (o2.departamento_recogida_id, o2.departamento_entrega_id)
    WHERE o2.cliente_id = c.id
      AND d2.nombre = 'Zacapa'
      AND o2.estado NOT IN ('cancelada')
)
-- Condición 3: El cliente NO ha transportado productos refrigerados NUNCA
AND NOT EXISTS (
    SELECT 1
    FROM ordenes_servicio o3
    INNER JOIN tipos_carga tc ON tc.id = o3.tipo_carga_id
    WHERE o3.cliente_id = c.id
      AND tc.nombre = 'Refrigerado'
)
ORDER BY c.nombre;

-- ============================================================================
-- Resultado esperado con los datos semilla:
-- - Cementos Progreso Regional (NIT: 77889900): tiene servicios en El Progreso
--   y Zacapa con carga general, nunca ha usado refrigerado.
-- - Importadora del Caribe (NIT: 44556677): tiene servicios que tocan
--   El Progreso y Zacapa con carga general, nunca ha usado refrigerado.
-- ============================================================================


-- ============================================================================
-- CONSULTA B
-- ============================================================================
-- Objetivo: Obtener el monto total de gastos de los servicios prestados
--           durante enero 2018, el promedio de los servicios facturados
--           en ese mismo mes, y el monto de ganancia de la empresa.
--
-- Lógica:
--   1. Sumar todos los gastos operativos de las órdenes de enero 2018
--      (combustible + depreciación + viáticos + gastos adicionales de la orden)
--   2. Calcular el promedio de los montos facturados en enero 2018
--   3. Calcular ganancia = Total facturado - Total gastos operativos
-- ============================================================================

SELECT
    -- Total de gastos operativos de los servicios en enero 2018
    -- Calculado desde los campos de costo de la orden de servicio
    ROUND(
        SUM(os.costo_combustible + os.costo_depreciacion + os.costo_viaticos + os.costo_gastos_adicionales),
        2
    ) AS 'Total Gastos Operativos (Q)',

    -- Total facturado en enero 2018
    ROUND(
        SUM(f.total),
        2
    ) AS 'Total Facturado (Q)',

    -- Cantidad de servicios facturados
    COUNT(f.id) AS 'Cantidad de Servicios Facturados',

    -- Promedio de montos facturados
    ROUND(
        AVG(f.total),
        2
    ) AS 'Promedio Facturado por Servicio (Q)',

    -- Ganancia: Total facturado menos total de gastos operativos
    ROUND(
        SUM(f.total) - SUM(os.costo_combustible + os.costo_depreciacion + os.costo_viaticos + os.costo_gastos_adicionales),
        2
    ) AS 'Ganancia Neta de la Empresa (Q)'

FROM ordenes_servicio os
-- INNER JOIN con facturas para solo considerar servicios efectivamente facturados
INNER JOIN facturas f ON f.orden_id = os.id
WHERE
    -- Filtrar por facturas emitidas en enero 2018
    f.fecha_emision >= '2018-01-01'
    AND f.fecha_emision <= '2018-01-31'
    -- Solo facturas vigentes (no anuladas)
    AND f.estado != 'anulada';

-- ============================================================================
-- Resultado esperado con los datos semilla:
--
-- Las 7 órdenes de enero 2018:
--   Total Gastos Operativos = suma de (combustible + depreciación + viáticos + gastos_adicionales)
--   Total Facturado = suma de totales de facturas FAC-2018-0001 a FAC-2018-0007
--   Ganancia = Total Facturado - Total Gastos Operativos
--
-- Desglose de gastos por orden:
--   Orden 1: 516.67 + 123.25 + 350.00 + 75.00 = 1,064.92
--   Orden 2: 646.15 + 151.20 + 400.00 + 50.00 = 1,247.35
--   Orden 3: 273.68 +  78.00 + 150.00 + 30.00 =   531.68
--   Orden 4: 984.38 + 265.50 + 600.00 + 120.00 = 1,969.88
--   Orden 5: 180.00 +  42.75 + 200.00 + 25.00 =   447.75
--   Orden 6: 231.48 +  55.25 + 250.00 + 40.00 =   576.73
--   Orden 7: 1526.56 + 396.50 + 700.00 + 150.00 = 2,773.06
--   TOTAL GASTOS = 8,611.37
--
--   Total Facturado = 1,224.66 + 1,397.03 + 627.39 + 2,363.85 + 492.53 + 622.87 + 3,161.29 = 9,889.62
--   Ganancia = 9,889.62 - 8,611.37 = 1,278.25
-- ============================================================================


-- ============================================================================
-- CONSULTA B (ALTERNATIVA) — Usando detalle de gastos_orden
-- ============================================================================
-- Esta versión alternativa calcula los gastos desde la tabla de detalle
-- gastos_orden en lugar de los campos resumen de la orden.
-- Útil para auditoría de gastos reales registrados.
-- ============================================================================

SELECT
    -- Total de gastos reales registrados en detalle
    ROUND(
        (SELECT SUM(go.monto)
         FROM gastos_orden go
         INNER JOIN ordenes_servicio os2 ON os2.id = go.orden_id
         WHERE os2.fecha_inicio_servicio >= '2018-01-01'
           AND os2.fecha_fin_servicio <= '2018-01-31'),
        2
    ) AS 'Total Gastos Detallados (Q)',

    -- Total facturado
    ROUND(SUM(f.total), 2) AS 'Total Facturado (Q)',

    -- Cantidad de servicios
    COUNT(f.id) AS 'Cantidad Servicios',

    -- Promedio facturado por servicio
    ROUND(AVG(f.total), 2) AS 'Promedio por Servicio (Q)',

    -- Ganancia con base en gastos detallados
    ROUND(
        SUM(f.total) - (
            SELECT SUM(go.monto)
            FROM gastos_orden go
            INNER JOIN ordenes_servicio os2 ON os2.id = go.orden_id
            WHERE os2.fecha_inicio_servicio >= '2018-01-01'
              AND os2.fecha_fin_servicio <= '2018-01-31'
        ),
        2
    ) AS 'Ganancia Neta (Q)'

FROM facturas f
WHERE f.fecha_emision >= '2018-01-01'
  AND f.fecha_emision <= '2018-01-31'
  AND f.estado != 'anulada';
