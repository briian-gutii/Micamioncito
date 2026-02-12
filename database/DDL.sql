-- ============================================================================
-- SCRIPT DDL — Sistema de Gestión de Transporte "Mi Camioncito"
-- Motor: MySQL 8.0+
-- Codificación: UTF-8 (utf8mb4)
-- ============================================================================

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS mi_camioncito
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE mi_camioncito;

-- ============================================================================
-- CATÁLOGOS
-- ============================================================================

-- Tabla de regiones geográficas de Guatemala
CREATE TABLE regiones (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Catálogo de regiones geográficas de Guatemala (8 regiones oficiales)';

-- Tabla de departamentos de Guatemala (22 departamentos)
CREATE TABLE departamentos_gt (
    id        INT AUTO_INCREMENT PRIMARY KEY,
    nombre    VARCHAR(100) NOT NULL,
    region_id INT NOT NULL,

    CONSTRAINT fk_departamento_region
        FOREIGN KEY (region_id) REFERENCES regiones(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Catálogo de los 22 departamentos de Guatemala con su región';

CREATE INDEX idx_departamento_region ON departamentos_gt(region_id);

-- Catálogo de tipos de carga
CREATE TABLE tipos_carga (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Catálogo de tipos de carga: refrigerado, mudanza, paquetería, carga general';

-- Catálogo de tipos de gasto
CREATE TABLE tipos_gasto (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Catálogo de tipos de gasto operativo: peaje, aceite, viáticos, combustible, etc.';

-- ============================================================================
-- FLOTA VEHICULAR
-- ============================================================================

CREATE TABLE vehiculos (
    id                        INT AUTO_INCREMENT PRIMARY KEY,
    placa                     VARCHAR(20) NOT NULL,
    marca                     VARCHAR(50) NOT NULL,
    modelo                    VARCHAR(50) NOT NULL,
    anio                      INT NOT NULL,
    capacidad_m3              DECIMAL(10,2) NOT NULL,
    consumo_km_por_litro      DECIMAL(10,2) NOT NULL,
    costo_depreciacion_por_km DECIMAL(10,4) NOT NULL,
    tipo_carga_id             INT NOT NULL,
    estado                    ENUM('disponible','en_servicio','en_mantenimiento','fuera_de_servicio')
                              NOT NULL DEFAULT 'disponible',
    ubicacion_actual_depto_id INT NOT NULL,
    fecha_registro            DATE NOT NULL DEFAULT (CURRENT_DATE),
    activo                    BOOLEAN NOT NULL DEFAULT TRUE,

    CONSTRAINT uq_vehiculo_placa UNIQUE (placa),

    CONSTRAINT fk_vehiculo_tipo_carga
        FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_vehiculo_ubicacion
        FOREIGN KEY (ubicacion_actual_depto_id) REFERENCES departamentos_gt(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT chk_vehiculo_anio CHECK (anio >= 1990 AND anio <= 2030),
    CONSTRAINT chk_vehiculo_capacidad CHECK (capacidad_m3 > 0),
    CONSTRAINT chk_vehiculo_consumo CHECK (consumo_km_por_litro > 0),
    CONSTRAINT chk_vehiculo_depreciacion CHECK (costo_depreciacion_por_km >= 0)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de vehículos de la flota con características técnicas y operativas';

CREATE INDEX idx_vehiculo_placa ON vehiculos(placa);
CREATE INDEX idx_vehiculo_estado ON vehiculos(estado);
CREATE INDEX idx_vehiculo_tipo_carga ON vehiculos(tipo_carga_id);
CREATE INDEX idx_vehiculo_ubicacion ON vehiculos(ubicacion_actual_depto_id);
CREATE INDEX idx_vehiculo_activo ON vehiculos(activo);

-- ============================================================================
-- PERSONAL — CONDUCTORES Y AYUDANTES
-- ============================================================================

CREATE TABLE conductores (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    nombre          VARCHAR(100) NOT NULL,
    apellido        VARCHAR(100) NOT NULL,
    dpi             VARCHAR(20) NOT NULL,
    numero_licencia VARCHAR(50) NOT NULL,
    tipo_licencia   VARCHAR(10) NOT NULL,
    telefono        VARCHAR(20) DEFAULT NULL,
    email           VARCHAR(150) DEFAULT NULL,
    estado          ENUM('disponible','en_servicio','vacaciones','inactivo')
                    NOT NULL DEFAULT 'disponible',
    activo          BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_registro  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_conductor_dpi UNIQUE (dpi),
    CONSTRAINT uq_conductor_licencia UNIQUE (numero_licencia),

    CONSTRAINT chk_conductor_tipo_licencia CHECK (tipo_licencia IN ('A','B','C','M'))
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de conductores/pilotos con datos de identificación y licencia';

CREATE INDEX idx_conductor_dpi ON conductores(dpi);
CREATE INDEX idx_conductor_estado ON conductores(estado);
CREATE INDEX idx_conductor_activo ON conductores(activo);

CREATE TABLE ayudantes (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    nombre         VARCHAR(100) NOT NULL,
    apellido       VARCHAR(100) NOT NULL,
    dpi            VARCHAR(20) NOT NULL,
    telefono       VARCHAR(20) DEFAULT NULL,
    estado         ENUM('disponible','en_servicio','vacaciones','inactivo')
                   NOT NULL DEFAULT 'disponible',
    activo         BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_ayudante_dpi UNIQUE (dpi)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de ayudantes de transporte';

CREATE INDEX idx_ayudante_dpi ON ayudantes(dpi);
CREATE INDEX idx_ayudante_estado ON ayudantes(estado);
CREATE INDEX idx_ayudante_activo ON ayudantes(activo);

-- ============================================================================
-- CLIENTES
-- ============================================================================

CREATE TABLE clientes (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    nit              VARCHAR(20) NOT NULL,
    nombre           VARCHAR(150) NOT NULL,
    razon_social     VARCHAR(200) DEFAULT NULL,
    telefono         VARCHAR(20) DEFAULT NULL,
    email            VARCHAR(150) DEFAULT NULL,
    direccion        TEXT DEFAULT NULL,
    porcentaje_cargo DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    activo           BOOLEAN NOT NULL DEFAULT TRUE,
    fecha_registro   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT uq_cliente_nit UNIQUE (nit),

    CONSTRAINT chk_cliente_porcentaje CHECK (porcentaje_cargo >= 0 AND porcentaje_cargo <= 100)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de clientes con NIT, datos de contacto y porcentaje de cargo';

CREATE INDEX idx_cliente_nit ON clientes(nit);
CREATE INDEX idx_cliente_activo ON clientes(activo);

-- ============================================================================
-- ÓRDENES DE SERVICIO
-- ============================================================================

CREATE TABLE ordenes_servicio (
    id                        INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id                INT NOT NULL,
    vehiculo_id               INT DEFAULT NULL,
    conductor_id              INT DEFAULT NULL,
    tipo_carga_id             INT NOT NULL,
    fecha_solicitud           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_inicio_servicio     DATE NOT NULL,
    fecha_fin_servicio        DATE NOT NULL,
    direccion_recogida        VARCHAR(300) NOT NULL,
    departamento_recogida_id  INT NOT NULL,
    direccion_entrega         VARCHAR(300) NOT NULL,
    departamento_entrega_id   INT NOT NULL,
    distancia_km              DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    costo_combustible         DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    costo_depreciacion        DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    costo_viaticos            DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    costo_gastos_adicionales  DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    subtotal                  DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    porcentaje_cargo_cliente  DECIMAL(5,2) NOT NULL DEFAULT 0.00,
    total_cliente             DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    requiere_documentacion    BOOLEAN NOT NULL DEFAULT FALSE,
    documentacion_descripcion TEXT DEFAULT NULL,
    estado                    ENUM('cotizacion','confirmada','en_transito','completada','facturada','cancelada')
                              NOT NULL DEFAULT 'cotizacion',
    fecha_creacion            DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion       DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_orden_cliente
        FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_orden_vehiculo
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_orden_conductor
        FOREIGN KEY (conductor_id) REFERENCES conductores(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_orden_tipo_carga
        FOREIGN KEY (tipo_carga_id) REFERENCES tipos_carga(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_orden_depto_recogida
        FOREIGN KEY (departamento_recogida_id) REFERENCES departamentos_gt(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT fk_orden_depto_entrega
        FOREIGN KEY (departamento_entrega_id) REFERENCES departamentos_gt(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT chk_orden_fechas CHECK (fecha_fin_servicio >= fecha_inicio_servicio),
    CONSTRAINT chk_orden_distancia CHECK (distancia_km >= 0),
    CONSTRAINT chk_orden_costos CHECK (
        costo_combustible >= 0 AND costo_depreciacion >= 0 AND
        costo_viaticos >= 0 AND costo_gastos_adicionales >= 0 AND
        subtotal >= 0 AND total_cliente >= 0
    ),
    CONSTRAINT chk_orden_porcentaje CHECK (porcentaje_cargo_cliente >= 0 AND porcentaje_cargo_cliente <= 100)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Órdenes de servicio de transporte con costos calculados y estado del flujo';

CREATE INDEX idx_orden_cliente ON ordenes_servicio(cliente_id);
CREATE INDEX idx_orden_vehiculo ON ordenes_servicio(vehiculo_id);
CREATE INDEX idx_orden_conductor ON ordenes_servicio(conductor_id);
CREATE INDEX idx_orden_estado ON ordenes_servicio(estado);
CREATE INDEX idx_orden_fechas ON ordenes_servicio(fecha_inicio_servicio, fecha_fin_servicio);
CREATE INDEX idx_orden_tipo_carga ON ordenes_servicio(tipo_carga_id);
CREATE INDEX idx_orden_depto_recogida ON ordenes_servicio(departamento_recogida_id);
CREATE INDEX idx_orden_depto_entrega ON ordenes_servicio(departamento_entrega_id);

-- Tabla intermedia: ayudantes asignados a cada orden
CREATE TABLE ordenes_ayudantes (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    orden_id         INT NOT NULL,
    ayudante_id      INT NOT NULL,
    viatico_asignado DECIMAL(18,2) NOT NULL DEFAULT 0.00,

    CONSTRAINT fk_ordayu_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_ordayu_ayudante
        FOREIGN KEY (ayudante_id) REFERENCES ayudantes(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT uq_orden_ayudante UNIQUE (orden_id, ayudante_id),
    CONSTRAINT chk_viatico CHECK (viatico_asignado >= 0)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Relación muchos-a-muchos entre órdenes de servicio y ayudantes, con viático individual';

CREATE INDEX idx_ordayu_orden ON ordenes_ayudantes(orden_id);
CREATE INDEX idx_ordayu_ayudante ON ordenes_ayudantes(ayudante_id);

-- ============================================================================
-- GASTOS POR ORDEN
-- ============================================================================

CREATE TABLE gastos_orden (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    orden_id      INT NOT NULL,
    tipo_gasto_id INT NOT NULL,
    descripcion   VARCHAR(300) DEFAULT NULL,
    monto         DECIMAL(18,2) NOT NULL,
    fecha         DATE NOT NULL,

    CONSTRAINT fk_gasto_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_gasto_tipo
        FOREIGN KEY (tipo_gasto_id) REFERENCES tipos_gasto(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT chk_gasto_monto CHECK (monto >= 0)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro detallado de gastos operativos por cada orden de servicio';

CREATE INDEX idx_gasto_orden ON gastos_orden(orden_id);
CREATE INDEX idx_gasto_tipo ON gastos_orden(tipo_gasto_id);
CREATE INDEX idx_gasto_fecha ON gastos_orden(fecha);

-- ============================================================================
-- AGENDA / DISPONIBILIDAD
-- ============================================================================

-- Agenda de vehículos (reservas por rango de fechas)
CREATE TABLE agenda_vehiculos (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    vehiculo_id  INT NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin    DATE NOT NULL,
    orden_id     INT DEFAULT NULL,
    estado       ENUM('reservado','en_curso','completado','cancelado')
                 NOT NULL DEFAULT 'reservado',

    CONSTRAINT fk_agveh_vehiculo
        FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_agveh_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE SET NULL,

    CONSTRAINT chk_agveh_fechas CHECK (fecha_fin >= fecha_inicio)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Agenda de reservas de vehículos para consultas de disponibilidad';

CREATE INDEX idx_agveh_vehiculo ON agenda_vehiculos(vehiculo_id);
CREATE INDEX idx_agveh_fechas ON agenda_vehiculos(fecha_inicio, fecha_fin);
CREATE INDEX idx_agveh_estado ON agenda_vehiculos(estado);

-- Agenda de conductores
CREATE TABLE agenda_conductores (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    conductor_id INT NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin    DATE NOT NULL,
    orden_id     INT DEFAULT NULL,
    estado       ENUM('reservado','en_curso','completado','cancelado')
                 NOT NULL DEFAULT 'reservado',

    CONSTRAINT fk_agcon_conductor
        FOREIGN KEY (conductor_id) REFERENCES conductores(id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_agcon_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE SET NULL,

    CONSTRAINT chk_agcon_fechas CHECK (fecha_fin >= fecha_inicio)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Agenda de reservas de conductores para consultas de disponibilidad';

CREATE INDEX idx_agcon_conductor ON agenda_conductores(conductor_id);
CREATE INDEX idx_agcon_fechas ON agenda_conductores(fecha_inicio, fecha_fin);
CREATE INDEX idx_agcon_estado ON agenda_conductores(estado);

-- Agenda de ayudantes
CREATE TABLE agenda_ayudantes (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    ayudante_id  INT NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin    DATE NOT NULL,
    orden_id     INT DEFAULT NULL,
    estado       ENUM('reservado','en_curso','completado','cancelado')
                 NOT NULL DEFAULT 'reservado',

    CONSTRAINT fk_agayu_ayudante
        FOREIGN KEY (ayudante_id) REFERENCES ayudantes(id)
        ON UPDATE CASCADE ON DELETE CASCADE,

    CONSTRAINT fk_agayu_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE SET NULL,

    CONSTRAINT chk_agayu_fechas CHECK (fecha_fin >= fecha_inicio)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Agenda de reservas de ayudantes para consultas de disponibilidad';

CREATE INDEX idx_agayu_ayudante ON agenda_ayudantes(ayudante_id);
CREATE INDEX idx_agayu_fechas ON agenda_ayudantes(fecha_inicio, fecha_fin);
CREATE INDEX idx_agayu_estado ON agenda_ayudantes(estado);

-- ============================================================================
-- FACTURACIÓN
-- ============================================================================

CREATE TABLE facturas (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    orden_id        INT NOT NULL,
    numero_factura  VARCHAR(50) NOT NULL,
    nit_cliente     VARCHAR(20) NOT NULL,
    nombre_cliente  VARCHAR(200) NOT NULL,
    fecha_emision   DATE NOT NULL,
    subtotal        DECIMAL(18,2) NOT NULL,
    impuestos       DECIMAL(18,2) NOT NULL DEFAULT 0.00,
    total           DECIMAL(18,2) NOT NULL,
    estado          ENUM('emitida','pagada','anulada') NOT NULL DEFAULT 'emitida',

    CONSTRAINT uq_factura_numero UNIQUE (numero_factura),

    CONSTRAINT fk_factura_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,

    CONSTRAINT chk_factura_montos CHECK (subtotal >= 0 AND impuestos >= 0 AND total >= 0)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Facturas emitidas vinculadas a órdenes de servicio completadas';

CREATE INDEX idx_factura_orden ON facturas(orden_id);
CREATE INDEX idx_factura_numero ON facturas(numero_factura);
CREATE INDEX idx_factura_fecha ON facturas(fecha_emision);
CREATE INDEX idx_factura_estado ON facturas(estado);
CREATE INDEX idx_factura_nit ON facturas(nit_cliente);

-- ============================================================================
-- NOTIFICACIONES POR CORREO ELECTRÓNICO
-- ============================================================================

CREATE TABLE notificaciones_email (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    orden_id     INT DEFAULT NULL,
    cliente_id   INT NOT NULL,
    tipo         VARCHAR(50) NOT NULL,
    asunto       VARCHAR(300) NOT NULL,
    cuerpo       TEXT NOT NULL,
    fecha_envio  DATETIME DEFAULT NULL,
    estado_envio ENUM('pendiente','enviado','fallido') NOT NULL DEFAULT 'pendiente',

    CONSTRAINT fk_notif_orden
        FOREIGN KEY (orden_id) REFERENCES ordenes_servicio(id)
        ON UPDATE CASCADE ON DELETE SET NULL,

    CONSTRAINT fk_notif_cliente
        FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci
  COMMENT='Registro de notificaciones por correo electrónico enviadas a clientes';

CREATE INDEX idx_notif_orden ON notificaciones_email(orden_id);
CREATE INDEX idx_notif_cliente ON notificaciones_email(cliente_id);
CREATE INDEX idx_notif_estado ON notificaciones_email(estado_envio);
CREATE INDEX idx_notif_fecha ON notificaciones_email(fecha_envio);
