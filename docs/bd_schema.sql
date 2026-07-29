-- Creación de la Base de Datos
DROP DATABASE IF EXISTS db_sistema_autos_autonomos;
CREATE DATABASE db_sistema_autos_autonomos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_sistema_autos_autonomos;

-- 1. Tabla: rol_usuario
CREATE TABLE rol_usuario (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE,
    descripcion VARCHAR(150)
);

INSERT INTO rol_usuario (nombre_rol, descripcion) VALUES
('Administrador', 'Control total de la plataforma y auditoría de sistemas'),
('IngenieroProduccion', 'Registro de chasis, líneas y componentes de hardware'),
('TecnicoPruebas', 'Ejecución de pruebas dinámicas de IA y emisión de certificados'),
('GestorFlota', 'Monitoreo telemétrico, rutas y alertas de flotas comerciales'),
('AuditorTransito', 'Consulta de reportes de seguridad, incidentes y cumplimiento legal'),
('UsuarioFinal', 'Verificación de estado de vehículo y recepción de notificaciones'),
('SoporteTecnico', 'Atención de incidencias de software y mantenimiento correctivo'),
('SupervisorCalidad', 'Validación final de estándares de ensamblaje industrial'),
('OperadorLogistica', 'Gestión de estaciones de carga y redes de energía'),
('AnalistaDatos', 'Explotación de métricas de telemetría y desempeño global');

-- 2. Tabla: usuario
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    id_rol INT NOT NULL,
    estado ENUM('Activo', 'Inactivo', 'Suspendido') DEFAULT 'Activo',
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_usuario_rol FOREIGN KEY (id_rol) REFERENCES rol_usuario(id_rol) ON UPDATE CASCADE
);

INSERT INTO usuario (nombre_completo, email, password_hash, id_rol, estado) VALUES
('Carlos Mendoza', 'carlos.mendoza@autonomous.com', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 1, 'Activo'),
('Laura Gomez', 'laura.gomez@factory.com', 'b5b08d4a123e4293f77341235b2e947a123f81e7d23a41b2c3d4e5f678901234', 2, 'Activo'),
('Andres Parra', 'andres.parra@tests.com', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', 3, 'Activo'),
('Sofia Ramirez', 'sofia.ramirez@fleettrans.com', 'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ceata', 4, 'Activo'),
('Miguel Torres', 'miguel.torres@transito.gov.co', '4e5f678901234a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7', 5, 'Activo'),
('Diana Rojas', 'diana.rojas@clientmail.com', '98e86f7f7a27ae3a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e99', 6, 'Activo'),
('Jorge Cardenas', 'jorge.cardenas@support.com', 'd3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b856', 7, 'Activo'),
('Valeria Ruiz', 'valeria.ruiz@quality.com', 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b857', 8, 'Activo'),
('Esteban Morales', 'esteban.morales@logistics.com', 'f3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b858', 9, 'Activo'),
('Camila Ospina', 'camila.ospina@analytics.com', 'a3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b859', 10, 'Activo');

-- 3. Tabla: flota (Empresas de transporte)
CREATE TABLE flota (
    id_flota INT AUTO_INCREMENT PRIMARY KEY,
    nombre_empresa VARCHAR(100) NOT NULL,
    representante VARCHAR(100) NOT NULL,
    pais VARCHAR(50) NOT NULL,
    contacto_comercial VARCHAR(100),
    fecha_registro DATE NOT NULL,
    activo BOOLEAN DEFAULT TRUE
);

INSERT INTO flota (nombre_empresa, representante, pais, contacto_comercial, fecha_registro, activo) VALUES
('CyberCab Colombia S.A.S.', 'Julian Castro', 'Colombia', '+573104567890', '2025-01-15', TRUE),
('Andean Autonomous Transit', 'Mariana Velez', 'Colombia', '+573209876543', '2025-02-20', TRUE),
('Bogota Smart Fleet', 'Hernan Gomez', 'Colombia', '+573152345678', '2025-03-10', TRUE),
('MetroDrive Autonomous', 'Lucia Mendez', 'Ecuador', '+593987654321', '2025-04-05', TRUE),
('Inca Mobility Tech', 'Carlos Quispe', 'Perú', '+51912345678', '2025-05-12', TRUE),
('Pacific Autonomous Lines', 'Fernanda Silva', 'Chile', '+56987654321', '2025-06-01', TRUE),
('Amazonas Smart Transit', 'Roberto Diaz', 'Brasil', '+551198765432', '2025-06-18', TRUE),
('Caribe Cyber Logistics', 'Patricia Leon', 'Colombia', '+573001234567', '2025-07-01', TRUE),
('Central Valley AI Cabs', 'David Miller', 'Estados Unidos', '+12025550143', '2025-07-22', TRUE),
('NeoMedellin AutoFleet', 'Andrea Restrepo', 'Colombia', '+573117890123', '2025-08-10', TRUE);

-- 4. Tabla: planta_produccion
CREATE TABLE planta_produccion (
    id_planta INT AUTO_INCREMENT PRIMARY KEY,
    nombre_planta VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(150) NOT NULL,
    capacidad_mensual INT NOT NULL,
    responsable_linea VARCHAR(100)
);

INSERT INTO planta_produccion (nombre_planta, ubicacion, capacidad_mensual, responsable_linea) VALUES
('Gigafactory CIMI I', 'Floridablanca, Santander', 500, 'Ing. Mauricio Perez'),
('Planta Ensamble Bogota Sur', 'Bogota D.C., Colombia', 300, 'Ing. Sandra Milena'),
('NeoTech Manufacturing', 'Medellin, Antioquia', 450, 'Ing. Bernardo Ospina'),
('Andean Robotics Hub', 'Cali, Valle del Cauca', 250, 'Ing. Claudia Jaramillo'),
('Quito AutoAssembly', 'Quito, Ecuador', 200, 'Ing. Xavier Benitez'),
('Lima Smart Tech Plant', 'Lima, Perú', 350, 'Ing. Rosa Huaman'),
('Santiago Autonomous Center', 'Santiago, Chile', 400, 'Ing. Matias Rojas'),
('Sao Paulo Cyber Plant', 'Sao Paulo, Brasil', 600, 'Ing. Joao Silva'),
('Austin AI Production Facility', 'Texas, Estados Unidos', 1000, 'Ing. John Carter'),
('Cartagena Advanced Shipyard', 'Cartagena, Colombia', 150, 'Ing. Tatiana Morales');

-- 5. Tabla: vehiculo
CREATE TABLE vehiculo (
    id_vehiculo INT AUTO_INCREMENT PRIMARY KEY,
    vin VARCHAR(17) NOT NULL UNIQUE,
    modelo VARCHAR(50) NOT NULL,
    fabricante VARCHAR(50) NOT NULL,
    anio INT NOT NULL,
    estado ENUM('En Fabricación', 'Prueba', 'Listo para Operación', 'Mantenimiento', 'Inactivo') DEFAULT 'En Fabricación',
    kilometraje FLOAT DEFAULT 0.0,
    nivel_autonomia INT NOT NULL,
    id_flota INT NOT NULL,
    id_planta INT NOT NULL,
    CONSTRAINT fk_vehiculo_flota FOREIGN KEY (id_flota) REFERENCES flota(id_flota) ON UPDATE CASCADE,
    CONSTRAINT fk_vehiculo_planta FOREIGN KEY (id_planta) REFERENCES planta_produccion(id_planta) ON UPDATE CASCADE
);

INSERT INTO vehiculo (vin, modelo, fabricante, anio, estado, kilometraje, nivel_autonomia, id_flota, id_planta) VALUES
('8AW1Z34HX6R901234', 'CyberCar X1', 'NeoMotors', 2026, 'Listo para Operación', 1450.5, 4, 1, 1),
('1FA6P8CF8H5102938', 'Autonomous Urban 2', 'AndeanTech', 2026, 'Listo para Operación', 3200.0, 4, 2, 2),
('4T1B11HK5LU782391', 'AI Cruiser Pro', 'CyberVehicles', 2026, 'Prueba', 450.2, 5, 3, 3),
('SALWR2V47HA923184', 'RoboBus City', 'MetroMove', 2025, 'Mantenimiento', 12500.8, 4, 4, 4),
('WP0AB2Y15MS839210', 'IncaDrive S', 'NeoMotors', 2026, 'Listo para Operación', 890.0, 5, 5, 5),
('JH4KA8H63KC592183', 'Pacific Rider', 'AndeanTech', 2026, 'En Fabricación', 0.0, 4, 6, 6),
('9BWZZZ377VT019283', 'Amazonas AI V1', 'CyberVehicles', 2025, 'Listo para Operación', 21400.3, 4, 7, 7),
('1HGCR2F85HA991823', 'Caribe Autonomous', 'NeoMotors', 2026, 'Prueba', 120.0, 5, 8, 8),
('5YJ3E1EB8NF192834', 'Austin Cyber Model', 'TeslaAI Corp', 2026, 'Listo para Operación', 5600.4, 5, 9, 9),
('8AGBC43HX7M192837', 'Paisas Smart Cab', 'AndeanTech', 2026, 'En Fabricación', 0.0, 4, 10, 10);

-- 6. Tabla: componente
CREATE TABLE componente (
    id_componente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    tipo ENUM('Sensor', 'Cámara', 'Batería', 'LIDAR', 'Unidad Procesamiento IA', 'Radar') NOT NULL,
    num_serie VARCHAR(50) NOT NULL UNIQUE,
    proveedor VARCHAR(100) NOT NULL,
    fecha_instalacion DATE NOT NULL,
    estado ENUM('Operativo', 'Falla', 'Reemplazo', 'Calibración') DEFAULT 'Operativo',
    id_vehiculo INT NOT NULL,
    CONSTRAINT fk_componente_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo) ON UPDATE CASCADE
);

INSERT INTO componente (nombre, tipo, num_serie, proveedor, fecha_instalacion, estado, id_vehiculo) VALUES
('Velodyne Ultra Puck', 'LIDAR', 'LIDAR-99281-AX', 'Velodyne Lidar', '2026-01-20', 'Operativo', 1),
('Sony IMX490 HighDef', 'Cámara', 'CAM-SONY-4412', 'Sony Semiconductor', '2026-01-20', 'Operativo', 1),
('LiFePO4 100kWh Pack', 'Batería', 'BAT-CELL-88192', 'CATL Energy', '2026-01-21', 'Operativo', 1),
('Continental ARS408', 'Radar', 'RADAR-CONT-102', 'Continental AG', '2026-02-05', 'Operativo', 2),
('NVIDIA DRIVE AGX Pegasus', 'Unidad Procesamiento IA', 'NVI-PEG-7719', 'NVIDIA', '2026-02-06', 'Operativo', 2),
('Oster OS1-128', 'LIDAR', 'LIDAR-OST-3392', 'Ouster Inc', '2026-02-10', 'Calibración', 3),
('Bosch Stereo Camera', 'Cámara', 'CAM-BOSCH-991', 'Bosch Automotive', '2026-02-15', 'Operativo', 4),
('SolidState Energy Pack', 'Batería', 'BAT-SS-55102', 'QuantumScape', '2026-03-01', 'Operativo', 5),
('LeddarTech LeddarEcho', 'Sensor', 'SENS-LED-1102', 'LeddarTech', '2026-03-05', 'Operativo', 7),
('Intel Mobileye EyeQ5', 'Unidad Procesamiento IA', 'INTEL-EQ5-99', 'Intel Autonomous', '2026-03-10', 'Operativo', 9);

-- 7. Tabla: prueba
CREATE TABLE prueba (
    id_prueba INT AUTO_INCREMENT PRIMARY KEY,
    fecha DATETIME NOT NULL,
    tipo ENUM('Estática', 'Dinámica', 'IA-Autónoma', 'Calibración Sensores') NOT NULL,
    resultado ENUM('Aprobado', 'Rechazado', 'Parcial', 'Aprobado con Observaciones') NOT NULL,
    id_certificado VARCHAR(50) UNIQUE,
    observaciones TEXT,
    id_vehiculo INT NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT fk_prueba_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo) ON UPDATE CASCADE,
    CONSTRAINT fk_prueba_usuario FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON UPDATE CASCADE
);

INSERT INTO prueba (fecha, tipo, resultado, id_certificado, observaciones, id_vehiculo, id_usuario) VALUES
('2026-01-25 10:30:00', 'Dinámica', 'Aprobado', 'CERT-2026-001', 'Sincronía perfecta entre LIDAR y frenado autónomo.', 1, 3),
('2026-02-10 14:15:00', 'IA-Autónoma', 'Aprobado', 'CERT-2026-002', 'Algoritmo de evasión de peatones superó umbral mínimo.', 2, 3),
('2026-02-18 09:00:00', 'Calibración Sensores', 'Parcial', NULL, 'Desviación leve en cámara lateral derecha, requiere reajuste.', 3, 3),
('2026-02-22 16:45:00', 'Dinámica', 'Rechazado', NULL, 'Fallo de latencia en la red V2X durante prueba de alta velocidad.', 4, 3),
('2026-03-02 11:20:00', 'IA-Autónoma', 'Aprobado', 'CERT-2026-005', 'Comportamiento excelente en intersecciones complejas con semáforo inteligente.', 5, 3),
('2026-03-08 08:30:00', 'Estática', 'Aprobado', 'CERT-2026-006', 'Pruebas de aislamiento eléctrico completadas con éxito.', 6, 3),
('2026-03-12 15:00:00', 'Dinámica', 'Aprobado', 'CERT-2026-007', 'Validación de autonomía en condiciones de lluvia simulada.', 7, 3),
('2026-03-15 13:10:00', 'Calibración Sensores', 'Aprobado con Observaciones', 'CERT-2026-008', 'Sensores radar calibrados con margen de tolerancia aceptable.', 8, 3),
('2026-03-20 16:00:00', 'IA-Autónoma', 'Aprobado', 'CERT-2026-009', 'Nivel 5 de autonomía verificado en circuito urbano automatizado.', 9, 3),
('2026-03-22 10:00:00', 'Estática', 'Aprobado', 'CERT-2026-010', 'Verificación estructural y de chasis aprobada por control de calidad.', 10, 3);

-- 8. Tabla: telemetria
CREATE TABLE telemetria (
    id_telemetria BIGINT AUTO_INCREMENT PRIMARY KEY,
    fecha_hora DATETIME NOT NULL,
    velocidad DOUBLE NOT NULL,
    latitud DOUBLE NOT NULL,
    longitud DOUBLE NOT NULL,
    nivel_bateria INT NOT NULL,
    estado_conexion ENUM('Conectado', 'Intermitente', 'Desconectado') DEFAULT 'Conectado',
    id_vehiculo INT NOT NULL,
    CONSTRAINT fk_telemetria_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo) ON UPDATE CASCADE
);

INSERT INTO telemetria (fecha_hora, velocidad, latitud, longitud, nivel_bateria, estado_conexion, id_vehiculo) VALUES
('2026-07-22 11:00:00', 45.5, 7.1193, -73.1198, 88, 'Conectado', 1),
('2026-07-22 11:01:00', 50.2, 4.6097, -74.0817, 75, 'Conectado', 2),
('2026-07-22 11:02:00', 0.0, 6.2442, -75.5812, 92, 'Conectado', 3),
('2026-07-22 11:03:00', 12.0, -0.1807, -78.4678, 40, 'Intermitente', 4),
('2026-07-22 11:04:00', 60.8, -12.0464, -77.0428, 95, 'Conectado', 5),
('2026-07-22 11:05:00', 0.0, -33.4489, -70.6693, 100, 'Conectado', 6),
('2026-07-22 11:06:00', 35.4, -23.5505, -46.6333, 62, 'Conectado', 7),
('2026-07-22 11:07:00', 22.1, 10.3910, -75.4794, 80, 'Conectado', 8),
('2026-07-22 11:08:00', 75.0, 30.2672, -97.7431, 85, 'Conectado', 9),
('2026-07-22 11:09:00', 0.0, 7.1250, -73.1200, 100, 'Conectado', 10);

-- 9. Tabla: mantenimiento
CREATE TABLE mantenimiento (
    id_mantenimiento INT AUTO_INCREMENT PRIMARY KEY,
    fecha_programada DATE NOT NULL,
    tipo_mantenimiento ENUM('Preventivo', 'Correctivo', 'Actualización Firmware') NOT NULL,
    descripcion TEXT,
    costo DECIMAL(10,2),
    estado ENUM('Pendiente', 'En Proceso', 'Completado') DEFAULT 'Pendiente',
    id_vehiculo INT NOT NULL,
    id_usuario INT NOT NULL,
    CONSTRAINT fk_mantenimiento_vehiculo FOREIGN KEY (id_vehiculo) REFERENCES vehiculo(id_vehiculo) ON UPDATE CASCADE,
    CONSTRAINT fk_mantenimiento_usuario FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON UPDATE CASCADE
);

INSERT INTO mantenimiento (fecha_programada, tipo_mantenimiento, descripcion, costo, estado, id_vehiculo, id_usuario) VALUES
('2026-03-10', 'Preventivo', 'Limpieza general de lentes ópticos y sensores LIDAR', 150.00, 'Completado', 1, 7),
('2026-03-15', 'Actualización Firmware', 'Migración a Kernel IA v4.2 para optimización de frenado', 450.00, 'Completado', 2, 7),
('2026-03-20', 'Correctivo', 'Reemplazo de módulo radar frontal dañado por impacto menor', 1200.50, 'Completado', 4, 7),
('2026-04-01', 'Preventivo', 'Inspección de celdas de batería de alta densidad', 300.00, 'Pendiente', 5, 7),
('2026-04-05', 'Actualización Firmware', 'Parche de seguridad para protocolo V2X en red urbana', 200.00, 'Pendiente', 7, 7),
('2026-04-10', 'Preventivo', 'Calibración semestral de cámaras de alta definición', 250.00, 'Pendiente', 3, 7),
('2026-04-12', 'Correctivo', 'Sustitución de conector de carga eléctrica en estación', 500.00, 'En Proceso', 4, 7),
('2026-04-15', 'Preventivo', 'Revisión general de kilometraje y desgaste de neumáticos', 180.00, 'Pendiente', 9, 7),
('2026-04-20', 'Actualización Firmware', 'Actualización de mapas cartográficos urbanos en memoria local', 120.00, 'Pendiente', 8, 7),
('2026-04-25', 'Preventivo', 'Pruebas de diagnóstico electrónico en banco de potencia', 350.00, 'Pendiente', 1, 7);

-- 10. Tabla: bitacora (Auditoría transaccional)
CREATE TABLE bitacora (
    id_registro BIGINT AUTO_INCREMENT PRIMARY KEY,
    fecha_operacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    accion ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    tabla_afectada VARCHAR(50) NOT NULL,
    registro_afectado_id INT NOT NULL,
    descripcion_cambio TEXT,
    id_usuario INT NOT NULL,
    CONSTRAINT fk_bitacora_usuario FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario) ON UPDATE CASCADE
);

INSERT INTO bitacora (fecha_operacion, accion, tabla_afectada, registro_afectado_id, descripcion_cambio, id_usuario) VALUES
('2026-01-20 08:00:00', 'INSERT', 'vehiculo', 1, 'Registro inicial de chasis VIN 8AW1Z34HX6R901234', 2),
('2026-01-20 09:30:00', 'INSERT', 'componente', 1, 'Asociación de LIDAR Velodyne al vehículo 1', 2),
('2026-01-25 10:35:00', 'INSERT', 'prueba', 1, 'Certificación aprobada para vehículo 1', 3),
('2026-02-05 10:00:00', 'UPDATE', 'vehiculo', 2, 'Actualización de estado a Listo para Operación', 1),
('2026-02-15 14:00:00', 'INSERT', 'mantenimiento', 3, 'Orden de mantenimiento correctivo generada', 7),
('2026-02-22 17:00:00', 'UPDATE', 'vehiculo', 4, 'Cambio de estado a Mantenimiento tras fallo dinámico', 3),
('2026-03-01 11:00:00', 'INSERT', 'telemetria', 5, 'Registro masivo de telemetría en ruta interurbana', 4),
('2026-03-10 09:15:00', 'UPDATE', 'usuario', 3, 'Actualización de credenciales de seguridad', 1),
('2026-03-15 15:45:00', 'INSERT', 'prueba', 8, 'Prueba de calibración con observaciones registrada', 3),
('2026-03-22 11:30:00', 'UPDATE', 'vehiculo', 9, 'Actualización de kilometraje acumulado en ruta', 4);