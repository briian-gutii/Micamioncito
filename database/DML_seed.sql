-- ============================================================================
-- DATOS SEMILLA — Sistema "Mi Camioncito"
-- Datos coherentes con el contexto guatemalteco
-- ============================================================================

USE mi_camioncito;

-- ============================================================================
-- REGIONES DE GUATEMALA (8 regiones oficiales)
-- ============================================================================
INSERT INTO regiones (id, nombre, descripcion) VALUES
(1, 'Metropolitana',     'Región I — Departamento de Guatemala'),
(2, 'Norte',             'Región II — Alta y Baja Verapaz'),
(3, 'Nororiente',        'Región III — Chiquimula, El Progreso, Izabal, Zacapa'),
(4, 'Suroriente',        'Región IV — Jalapa, Jutiapa, Santa Rosa'),
(5, 'Central',           'Región V — Chimaltenango, Escuintla, Sacatepéquez'),
(6, 'Suroccidente',      'Región VI — Quetzaltenango, Retalhuleu, San Marcos, Sololá, Suchitepéquez, Totonicapán'),
(7, 'Noroccidente',      'Región VII — Huehuetenango, Quiché'),
(8, 'Petén',             'Región VIII — Departamento de Petén');

-- ============================================================================
-- DEPARTAMENTOS DE GUATEMALA (22 departamentos)
-- ============================================================================
INSERT INTO departamentos_gt (id, nombre, region_id) VALUES
(1,  'Guatemala',        1),
(2,  'Alta Verapaz',     2),
(3,  'Baja Verapaz',     2),
(4,  'Chiquimula',       3),
(5,  'El Progreso',      3),
(6,  'Izabal',           3),
(7,  'Zacapa',           3),
(8,  'Jalapa',           4),
(9,  'Jutiapa',          4),
(10, 'Santa Rosa',       4),
(11, 'Chimaltenango',    5),
(12, 'Escuintla',        5),
(13, 'Sacatepéquez',     5),
(14, 'Quetzaltenango',   6),
(15, 'Retalhuleu',       6),
(16, 'San Marcos',       6),
(17, 'Sololá',           6),
(18, 'Suchitepéquez',    6),
(19, 'Totonicapán',      6),
(20, 'Huehuetenango',    7),
(21, 'Quiché',           7),
(22, 'Petén',            8);

-- ============================================================================
-- TIPOS DE CARGA
-- ============================================================================
INSERT INTO tipos_carga (id, nombre, descripcion) VALUES
(1, 'Refrigerado',    'Transporte con cadena de frío para productos perecederos'),
(2, 'Mudanza',        'Transporte de mobiliario y enseres del hogar u oficina'),
(3, 'Paquetería',     'Transporte de paquetes y encomiendas de tamaño variado'),
(4, 'Carga General',  'Transporte de mercancía general sin requerimientos especiales');

-- ============================================================================
-- TIPOS DE GASTO
-- ============================================================================
INSERT INTO tipos_gasto (id, nombre, descripcion) VALUES
(1, 'Combustible', 'Gasto en diésel o gasolina del vehículo'),
(2, 'Peaje',       'Pagos de peaje en autopistas y carreteras'),
(3, 'Viáticos',    'Alimentación y hospedaje del personal en ruta'),
(4, 'Aceite',      'Cambio o reposición de aceite del motor'),
(5, 'Otros',       'Gastos adicionales no clasificados');

-- ============================================================================
-- VEHÍCULOS (10 unidades de ejemplo)
-- ============================================================================
INSERT INTO vehiculos (placa, marca, modelo, anio, capacidad_m3, consumo_km_por_litro, costo_depreciacion_por_km, tipo_carga_id, estado, ubicacion_actual_depto_id) VALUES
('P-001ABC', 'Hino',        '500 Series',  2022, 45.00,  4.50,  0.85, 4, 'disponible',     1),
('P-002DEF', 'Isuzu',       'NPR 75',      2021, 30.00,  5.20,  0.72, 3, 'disponible',     1),
('P-003GHI', 'Mitsubishi',  'Canter',      2023, 20.00,  6.00,  0.65, 3, 'disponible',     12),
('P-004JKL', 'Hino',        '300 Series',  2020, 35.00,  4.80,  0.90, 4, 'en_servicio',    7),
('P-005MNO', 'Thermoking',  'T-680 Refri', 2023, 40.00,  3.80,  1.20, 1, 'disponible',     1),
('P-006PQR', 'International','4300',        2019, 55.00,  3.50,  1.05, 4, 'en_mantenimiento',14),
('P-007STU', 'Freightliner','M2 106',      2022, 50.00,  4.00,  0.95, 2, 'disponible',     1),
('P-008VWX', 'Kenworth',    'T370 Refri',  2021, 38.00,  3.60,  1.15, 1, 'disponible',     6),
('P-009YZA', 'Isuzu',       'ELF 400',     2023, 18.00,  7.00,  0.55, 3, 'disponible',     5),
('P-010BCD', 'Hino',        '700 Series',  2020, 60.00,  3.20,  1.30, 4, 'disponible',     22);

-- ============================================================================
-- CONDUCTORES (8 pilotos)
-- ============================================================================
INSERT INTO conductores (nombre, apellido, dpi, numero_licencia, tipo_licencia, telefono, email, estado) VALUES
('Carlos',    'López García',     '1234567890101', 'LIC-GT-00101', 'C', '5555-0101', 'carlos.lopez@email.com',    'disponible'),
('Mario',     'Hernández Pérez',  '2345678901202', 'LIC-GT-00202', 'C', '5555-0202', 'mario.hernandez@email.com', 'disponible'),
('Juan',      'Morales Castillo', '3456789012303', 'LIC-GT-00303', 'C', '5555-0303', 'juan.morales@email.com',    'disponible'),
('Pedro',     'Ramírez Solís',    '4567890123404', 'LIC-GT-00404', 'B', '5555-0404', 'pedro.ramirez@email.com',   'en_servicio'),
('Roberto',   'Díaz Monterroso',  '5678901234505', 'LIC-GT-00505', 'C', '5555-0505', 'roberto.diaz@email.com',    'disponible'),
('Francisco', 'Gonzalez Ajú',     '6789012345606', 'LIC-GT-00606', 'C', '5555-0606', 'francisco.gonzalez@email.com','disponible'),
('Luis',      'Caal Choc',        '7890123456707', 'LIC-GT-00707', 'B', '5555-0707', 'luis.caal@email.com',       'disponible'),
('Miguel',    'Ixchop Toj',       '8901234567808', 'LIC-GT-00808', 'C', '5555-0808', 'miguel.ixchop@email.com',   'vacaciones');

-- ============================================================================
-- AYUDANTES (6 ayudantes)
-- ============================================================================
INSERT INTO ayudantes (nombre, apellido, dpi, telefono, estado) VALUES
('Sergio',  'Mejía Ramos',   '1111222233301', '5555-1001', 'disponible'),
('Oscar',   'Chávez López',  '2222333344402', '5555-1002', 'disponible'),
('Diego',   'Pop Cuc',       '3333444455503', '5555-1003', 'en_servicio'),
('Andrés',  'Ajcot Bol',     '4444555566604', '5555-1004', 'disponible'),
('Héctor',  'Barrios Juárez','5555666677705', '5555-1005', 'disponible'),
('Manuel',  'Quiñónez Sac',  '6666777788806', '5555-1006', 'disponible');

-- ============================================================================
-- CLIENTES (8 clientes guatemaltecos)
-- ============================================================================
INSERT INTO clientes (nit, nombre, razon_social, telefono, email, direccion, porcentaje_cargo) VALUES
('12345678',   'Distribuidora El Quetzal',   'Distribuidora El Quetzal, S.A.',     '2222-0001', 'ventas@elquetzal.gt',     '6a Avenida 12-34, Zona 1, Guatemala',          15.00),
('87654321',   'Comercial Los Altos',         'Comercial Los Altos, S.A.',          '2222-0002', 'info@losaltos.gt',        '4a Calle 5-67, Zona 3, Quetzaltenango',         12.00),
('11223344',   'Farmacia San Carlos',          'Farmacia San Carlos, S.A.',         '2222-0003', 'compras@fsancarlos.gt',   '1a Avenida 8-90, Zona 1, Escuintla',           18.00),
('55667788',   'Agroexport Maya',              'Agroexport Maya, S.A.',             '2222-0004', 'logistica@agromaya.gt',   '2a Calle 3-45, Zona 2, Cobán, Alta Verapaz',   20.00),
('99001122',   'Mueblería Don Pancho',         'Mueblería Don Pancho & Cía. Ltda.','2222-0005', 'pedidos@donpancho.gt',    '7a Avenida 1-23, Zona 4, Guatemala',            10.00),
('33445566',   'Pollo Campero Express',        'Pollo Campero de Guatemala, S.A.',  '2222-0006', 'logistica@campero.gt',    '12 Calle 4-56, Zona 10, Guatemala',             15.00),
('77889900',   'Cementos Progreso Regional',   'Cementos Progreso, S.A.',           '2222-0007', 'despacho@cempro.gt',      'Km 46.5 Carretera al Atlántico, El Progreso',   8.00),
('44556677',   'Importadora del Caribe',       'Importadora del Caribe, S.A.',      '2222-0008', 'importaciones@caribe.gt', 'Puerto Barrios, Izabal',                        14.00);

-- ============================================================================
-- ÓRDENES DE SERVICIO (datos de ejemplo, incluyendo enero 2018 para Serie III)
-- ============================================================================
INSERT INTO ordenes_servicio (cliente_id, vehiculo_id, conductor_id, tipo_carga_id, fecha_solicitud, fecha_inicio_servicio, fecha_fin_servicio, direccion_recogida, departamento_recogida_id, direccion_entrega, departamento_entrega_id, distancia_km, costo_combustible, costo_depreciacion, costo_viaticos, costo_gastos_adicionales, subtotal, porcentaje_cargo_cliente, total_cliente, estado) VALUES
-- Orden 1: Distribuidora El Quetzal — Guatemala a Zacapa (Carga General)
(1, 1, 1, 4, '2018-01-05 08:00:00', '2018-01-07', '2018-01-08', '6a Av. 12-34 Zona 1, Guatemala', 1, 'Km 145 Ruta al Atlántico, Zacapa', 7, 145.00, 516.67, 123.25, 350.00, 75.00, 1064.92, 15.00, 1224.66, 'facturada'),
-- Orden 2: Comercial Los Altos — Guatemala a Quetzaltenango (Paquetería)
(2, 2, 2, 3, '2018-01-10 09:30:00', '2018-01-12', '2018-01-13', 'Bodega Zona 12, Guatemala', 1, '4a Calle 5-67 Zona 3, Quetzaltenango', 14, 210.00, 646.15, 151.20, 400.00, 50.00, 1247.35, 12.00, 1397.03, 'facturada'),
-- Orden 3: Farmacia San Carlos — Escuintla a Guatemala (Refrigerado)
(3, 5, 3, 1, '2018-01-15 07:00:00', '2018-01-17', '2018-01-17', 'Puerto de Escuintla', 12, 'Zona 10, Guatemala', 1, 65.00, 273.68, 78.00, 150.00, 30.00, 531.68, 18.00, 627.39, 'facturada'),
-- Orden 4: Agroexport Maya — Cobán a Puerto Barrios (Carga General)
(4, 4, 4, 4, '2018-01-18 10:00:00', '2018-01-20', '2018-01-22', 'Bodega Central, Cobán', 2, 'Puerto Barrios, Izabal', 6, 295.00, 984.38, 265.50, 600.00, 120.00, 1969.88, 20.00, 2363.85, 'facturada'),
-- Orden 5: Mueblería Don Pancho — Guatemala a Antigua (Mudanza)
(5, 7, 5, 2, '2018-01-22 14:00:00', '2018-01-25', '2018-01-25', '7a Av. Zona 4, Guatemala', 1, 'Calle del Arco, Antigua Guatemala', 13, 45.00, 180.00, 42.75, 200.00, 25.00, 447.75, 10.00, 492.53, 'facturada'),
-- Orden 6: Cementos Progreso — El Progreso a Zacapa (Carga General)
(7, 1, 1, 4, '2018-01-25 06:00:00', '2018-01-27', '2018-01-28', 'Planta El Progreso', 5, 'Bodega Estanzuela, Zacapa', 7, 65.00, 231.48, 55.25, 250.00, 40.00, 576.73, 8.00, 622.87, 'facturada'),
-- Orden 7: Importadora del Caribe — Puerto Barrios a Guatemala (Carga General)
(8, 10, 6, 4, '2018-01-28 08:00:00', '2018-01-30', '2018-01-31', 'Muelle Puerto Barrios, Izabal', 6, 'Zona 12 Bodega, Guatemala', 1, 305.00, 1526.56, 396.50, 700.00, 150.00, 2773.06, 14.00, 3161.29, 'facturada'),

-- Órdenes recientes (2026) para datos funcionales
-- Orden 8: Cliente en El Progreso y Zacapa (para Consulta A)
(7, 1, 1, 4, '2026-01-10 08:00:00', '2026-01-15', '2026-01-16', 'Planta Cementos, El Progreso', 5, 'Depósito Zacapa', 7, 70.00, 250.00, 59.50, 280.00, 35.00, 624.50, 8.00, 674.46, 'completada'),
-- Orden 9: Importadora del Caribe — Izabal a El Progreso
(8, 10, 6, 4, '2026-01-20 09:00:00', '2026-01-25', '2026-01-26', 'Puerto Barrios, Izabal', 6, 'El Rancho, El Progreso', 5, 250.00, 1250.00, 325.00, 500.00, 100.00, 2175.00, 14.00, 2479.50, 'completada'),
-- Orden 10: Importadora del Caribe — Izabal a Zacapa
(8, 4, 4, 4, '2026-02-01 10:00:00', '2026-02-05', '2026-02-06', 'Puerto Barrios, Izabal', 6, 'Estanzuela, Zacapa', 7, 180.00, 600.00, 162.00, 400.00, 80.00, 1242.00, 14.00, 1415.88, 'en_transito'),
-- Orden 11: Farmacia San Carlos — Refrigerado (para excluir en Consulta A)
(3, 5, 3, 1, '2026-02-05 07:00:00', '2026-02-08', '2026-02-09', 'Escuintla', 12, 'El Progreso', 5, 180.00, 757.89, 216.00, 300.00, 45.00, 1318.89, 18.00, 1556.29, 'cotizacion'),
-- Orden 12: Pollo Campero — Refrigerado a Zacapa (para excluir en Consulta A)
(6, 8, 7, 1, '2026-02-06 08:00:00', '2026-02-10', '2026-02-11', 'Zona 10, Guatemala', 1, 'Zacapa Centro', 7, 155.00, 689.44, 178.25, 350.00, 60.00, 1277.69, 15.00, 1469.35, 'confirmada');

-- ============================================================================
-- AGENDA DE VEHÍCULOS (basada en las órdenes)
-- ============================================================================
INSERT INTO agenda_vehiculos (vehiculo_id, fecha_inicio, fecha_fin, orden_id, estado) VALUES
(1,  '2026-01-15', '2026-01-16', 8,  'completado'),
(10, '2026-01-25', '2026-01-26', 9,  'completado'),
(4,  '2026-02-05', '2026-02-06', 10, 'en_curso'),
(5,  '2026-02-08', '2026-02-09', 11, 'reservado'),
(8,  '2026-02-10', '2026-02-11', 12, 'reservado');

-- ============================================================================
-- AGENDA DE CONDUCTORES
-- ============================================================================
INSERT INTO agenda_conductores (conductor_id, fecha_inicio, fecha_fin, orden_id, estado) VALUES
(1, '2026-01-15', '2026-01-16', 8,  'completado'),
(6, '2026-01-25', '2026-01-26', 9,  'completado'),
(4, '2026-02-05', '2026-02-06', 10, 'en_curso'),
(3, '2026-02-08', '2026-02-09', 11, 'reservado'),
(7, '2026-02-10', '2026-02-11', 12, 'reservado');

-- ============================================================================
-- AGENDA DE AYUDANTES
-- ============================================================================
INSERT INTO agenda_ayudantes (ayudante_id, fecha_inicio, fecha_fin, orden_id, estado) VALUES
(3, '2026-02-05', '2026-02-06', 10, 'en_curso'),
(1, '2026-02-10', '2026-02-11', 12, 'reservado');

-- ============================================================================
-- AYUDANTES ASIGNADOS A ÓRDENES
-- ============================================================================
INSERT INTO ordenes_ayudantes (orden_id, ayudante_id, viatico_asignado) VALUES
(1, 1, 150.00),
(4, 2, 250.00),
(4, 3, 250.00),
(5, 4, 100.00),
(7, 5, 300.00),
(10, 3, 200.00),
(12, 1, 175.00);

-- ============================================================================
-- GASTOS DE ÓRDENES (detalle de gastos reales, enero 2018)
-- ============================================================================
INSERT INTO gastos_orden (orden_id, tipo_gasto_id, descripcion, monto, fecha) VALUES
-- Orden 1
(1, 1, 'Diésel ruta Guatemala-Zacapa',        520.00, '2018-01-07'),
(1, 2, 'Peaje Las Vacas',                       15.00, '2018-01-07'),
(1, 3, 'Almuerzo piloto y ayudante',            80.00, '2018-01-07'),
-- Orden 2
(2, 1, 'Diésel ruta Guatemala-Quetzaltenango', 650.00, '2018-01-12'),
(2, 2, 'Peaje Parramos',                        10.00, '2018-01-12'),
(2, 3, 'Viáticos piloto (almuerzo+cena)',       120.00, '2018-01-12'),
(2, 3, 'Hospedaje piloto Xela',                 150.00, '2018-01-12'),
-- Orden 3
(3, 1, 'Diésel Escuintla-Guatemala',           275.00, '2018-01-17'),
(3, 3, 'Almuerzo piloto',                        45.00, '2018-01-17'),
-- Orden 4
(4, 1, 'Diésel Cobán-Puerto Barrios',          990.00, '2018-01-20'),
(4, 2, 'Peaje ruta Polochic',                    25.00, '2018-01-20'),
(4, 3, 'Viáticos 2 días piloto',                300.00, '2018-01-21'),
(4, 3, 'Viáticos ayudantes (2)',                 400.00, '2018-01-21'),
(4, 4, 'Aceite motor (reposición en ruta)',      185.00, '2018-01-21'),
-- Orden 5
(5, 1, 'Combustible Guatemala-Antigua',         185.00, '2018-01-25'),
(5, 3, 'Almuerzo equipo',                        75.00, '2018-01-25'),
-- Orden 6
(6, 1, 'Diésel El Progreso-Zacapa',            235.00, '2018-01-27'),
(6, 2, 'Peaje ruta Atlántico',                   15.00, '2018-01-27'),
(6, 3, 'Viáticos piloto',                        90.00, '2018-01-27'),
-- Orden 7
(7, 1, 'Diésel Puerto Barrios-Guatemala',     1530.00, '2018-01-30'),
(7, 2, 'Peaje Río Dulce + Las Vacas',            30.00, '2018-01-30'),
(7, 3, 'Viáticos piloto y ayudante (2 días)',   450.00, '2018-01-31'),
(7, 5, 'Estacionamiento Puerto Barrios',          25.00, '2018-01-30');

-- ============================================================================
-- FACTURAS (enero 2018)
-- ============================================================================
INSERT INTO facturas (orden_id, numero_factura, nit_cliente, nombre_cliente, fecha_emision, subtotal, impuestos, total, estado) VALUES
(1, 'FAC-2018-0001', '12345678',  'Distribuidora El Quetzal',   '2018-01-09', 1064.92, 127.79, 1224.66, 'pagada'),
(2, 'FAC-2018-0002', '87654321',  'Comercial Los Altos',         '2018-01-14', 1247.35, 149.68, 1397.03, 'pagada'),
(3, 'FAC-2018-0003', '11223344',  'Farmacia San Carlos',         '2018-01-18', 531.68,   95.71,  627.39, 'pagada'),
(4, 'FAC-2018-0004', '55667788',  'Agroexport Maya',             '2018-01-23', 1969.88, 393.97, 2363.85, 'pagada'),
(5, 'FAC-2018-0005', '99001122',  'Mueblería Don Pancho',        '2018-01-26', 447.75,   44.78,  492.53, 'pagada'),
(6, 'FAC-2018-0006', '77889900',  'Cementos Progreso Regional',  '2018-01-29', 576.73,   46.14,  622.87, 'pagada'),
(7, 'FAC-2018-0007', '44556677',  'Importadora del Caribe',      '2018-01-31', 2773.06, 388.23, 3161.29, 'pagada');

-- ============================================================================
-- NOTIFICACIONES DE EMAIL
-- ============================================================================
INSERT INTO notificaciones_email (orden_id, cliente_id, tipo, asunto, cuerpo, fecha_envio, estado_envio) VALUES
(8,  7, 'cotizacion', 'Cotización de Servicio de Transporte #8',  'Estimado cliente, adjunto cotización por Q674.46 para transporte El Progreso - Zacapa.', '2026-01-10 08:15:00', 'enviado'),
(10, 8, 'cotizacion', 'Cotización de Servicio de Transporte #10', 'Estimado cliente, adjunto cotización por Q1,415.88 para transporte Izabal - Zacapa.',    '2026-02-01 10:30:00', 'enviado'),
(12, 6, 'cotizacion', 'Cotización de Servicio de Transporte #12', 'Estimado cliente, adjunto cotización por Q1,469.35 para transporte refrigerado a Zacapa.','2026-02-06 08:20:00', 'enviado');
