-- ===================================================
-- CONSULTAS DE VERIFICACIÓN — AutoGest
-- Sistema de Gestión de Automóviles Autónomos
-- ===================================================
-- Pegá la consulta que necesites en MySQL Workbench
-- y ejecutala para verificar cambios en la BD.
-- ===================================================

USE db_sistema_autos_autonomos;

-- ============================================
-- 1. CONSULTAS GENERALES
-- ============================================

-- 1.1 Contar registros de todas las tablas
SELECT 'vehiculo' AS tabla, COUNT(*) FROM vehiculo
UNION ALL SELECT 'prueba', COUNT(*) FROM prueba
UNION ALL SELECT 'componente', COUNT(*) FROM componente
UNION ALL SELECT 'telemetria', COUNT(*) FROM telemetria
UNION ALL SELECT 'mantenimiento', COUNT(*) FROM mantenimiento
UNION ALL SELECT 'flota', COUNT(*) FROM flota
UNION ALL SELECT 'planta_produccion', COUNT(*) FROM planta_produccion
UNION ALL SELECT 'usuario', COUNT(*) FROM usuario;

-- 1.2 Últimos 5 registros insertados en vehículos
SELECT id_vehiculo, vin, modelo, estado, anio FROM vehiculo ORDER BY id_vehiculo DESC LIMIT 5;

-- ============================================
-- 2. VEHÍCULOS
-- ============================================

-- 2.1 Todos los vehículos (vista completa con flota y planta)
SELECT v.*, f.nombre_empresa, p.nombre_planta
FROM vehiculo v
JOIN flota f ON v.id_flota = f.id_flota
JOIN planta_produccion p ON v.id_planta = p.id_planta
ORDER BY v.id_vehiculo DESC;

-- 2.2 Filtrar vehículos por estado
SELECT v.id_vehiculo, v.vin, v.modelo, v.estado, v.kilometraje, f.nombre_empresa
FROM vehiculo v JOIN flota f ON v.id_flota = f.id_flota
WHERE v.estado = 'Listo para Operación';

-- 2.3 Buscar vehículo por modelo
SELECT * FROM vehiculo WHERE modelo LIKE '%Cruiser%';

-- 2.4 Buscar vehículo por VIN exacto
SELECT * FROM vehiculo WHERE vin = '8AW1Z34HX6R901234';

-- 2.5 Vehículos agrupados por flota
SELECT f.nombre_empresa, COUNT(v.id_vehiculo) total
FROM flota f LEFT JOIN vehiculo v ON f.id_flota = v.id_flota
GROUP BY f.id_flota;

-- 2.6 Vehículos agrupados por planta
SELECT p.nombre_planta, COUNT(v.id_vehiculo) total
FROM planta_produccion p LEFT JOIN vehiculo v ON p.id_planta = v.id_planta
GROUP BY p.id_planta;

-- 2.7 Resumen: cuántos vehículos hay por estado
SELECT estado, COUNT(*) total FROM vehiculo GROUP BY estado;

-- 2.8 Vehículo con más componentes instalados
SELECT v.id_vehiculo, v.modelo, COUNT(c.id_componente) total_componentes
FROM vehiculo v JOIN componente c ON v.id_vehiculo = c.id_vehiculo
GROUP BY v.id_vehiculo ORDER BY total_componentes DESC;

-- 2.9 Historial completo de un vehículo (cambiá el ID)
SELECT v.*,
  (SELECT COUNT(*) FROM prueba WHERE id_vehiculo = v.id_vehiculo) pruebas,
  (SELECT COUNT(*) FROM mantenimiento WHERE id_vehiculo = v.id_vehiculo) mantenimientos,
  (SELECT COUNT(*) FROM componente WHERE id_vehiculo = v.id_vehiculo) componentes
FROM vehiculo v WHERE v.id_vehiculo = 1;

-- 2.10 Último vehículo registrado (recién insertado)
SELECT * FROM vehiculo ORDER BY id_vehiculo DESC LIMIT 1;

-- ============================================
-- 3. PRUEBAS
-- ============================================

-- 3.1 Todas las pruebas con vehículo y técnico
SELECT p.*, v.vin, v.modelo, u.nombre_completo tecnico
FROM prueba p
JOIN vehiculo v ON p.id_vehiculo = v.id_vehiculo
JOIN usuario u ON p.id_usuario = u.id_usuario
ORDER BY p.fecha DESC;

-- 3.2 Pruebas agrupadas por tipo
SELECT tipo, COUNT(*) total FROM prueba GROUP BY tipo;

-- 3.3 Pruebas agrupadas por resultado
SELECT resultado, COUNT(*) total FROM prueba GROUP BY resultado;

-- 3.4 Pruebas rechazadas (alertas)
SELECT p.*, v.modelo FROM prueba p JOIN vehiculo v ON p.id_vehiculo = v.id_vehiculo
WHERE p.resultado = 'Rechazado';

-- 3.5 Pruebas aprobadas con certificado
SELECT p.id_certificado, v.modelo, p.tipo, p.fecha
FROM prueba p JOIN vehiculo v ON p.id_vehiculo = v.id_vehiculo
WHERE p.id_certificado IS NOT NULL;

-- 3.6 Pruebas de un vehículo específico (cambiá el ID)
SELECT p.*, u.nombre_completo FROM prueba p JOIN usuario u ON p.id_usuario = u.id_usuario
WHERE p.id_vehiculo = 3 ORDER BY p.fecha DESC;

-- 3.7 Última prueba registrada
SELECT * FROM prueba ORDER BY id_prueba DESC LIMIT 1;

-- ============================================
-- 4. COMPONENTES
-- ============================================

-- 4.1 Todos los componentes con su vehículo
SELECT c.*, v.vin, v.modelo FROM componente c JOIN vehiculo v ON c.id_vehiculo = v.id_vehiculo;

-- 4.2 Componentes agrupados por tipo
SELECT tipo, COUNT(*) total FROM componente GROUP BY tipo;

-- 4.3 Componentes con estado diferente a Operativo
SELECT c.*, v.modelo FROM componente c JOIN vehiculo v ON c.id_vehiculo = v.id_vehiculo
WHERE c.estado != 'Operativo';

-- 4.4 Componentes de un vehículo específico (cambiá el ID)
SELECT * FROM componente WHERE id_vehiculo = 1;

-- 4.5 Proveedores más usados
SELECT proveedor, COUNT(*) total FROM componente GROUP BY proveedor ORDER BY total DESC;

-- ============================================
-- 5. TELEMETRÍA
-- ============================================

-- 5.1 Últimas 20 lecturas de telemetría
SELECT t.*, v.vin, v.modelo FROM telemetria t JOIN vehiculo v ON t.id_vehiculo = v.id_vehiculo
ORDER BY t.fecha_hora DESC LIMIT 20;

-- 5.2 Telemetría de un vehículo específico
SELECT * FROM telemetria WHERE id_vehiculo = 1 ORDER BY fecha_hora DESC;

-- 5.3 Vehículos con conexión intermitente o desconectada
SELECT DISTINCT v.vin, v.modelo FROM telemetria t JOIN vehiculo v ON t.id_vehiculo = v.id_vehiculo
WHERE t.estado_conexion != 'Conectado';

-- 5.4 Velocidad máxima registrada en el sistema
SELECT MAX(velocidad) maxima_velocidad_kmh FROM telemetria;

-- 5.5 Vehículos con batería baja (< 50%)
SELECT t.*, v.modelo FROM telemetria t JOIN vehiculo v ON t.id_vehiculo = v.id_vehiculo
WHERE t.nivel_bateria < 50 ORDER BY t.nivel_bateria ASC;

-- ============================================
-- 6. MANTENIMIENTO
-- ============================================

-- 6.1 Todos los mantenimientos con vehículo y técnico
SELECT m.*, v.vin, v.modelo, u.nombre_completo tecnico
FROM mantenimiento m
JOIN vehiculo v ON m.id_vehiculo = v.id_vehiculo
JOIN usuario u ON m.id_usuario = u.id_usuario
ORDER BY m.fecha_programada DESC;

-- 6.2 Mantenimientos pendientes y vencidos
SELECT m.*, v.modelo,
  DATEDIFF(CURDATE(), m.fecha_programada) dias_vencido
FROM mantenimiento m JOIN vehiculo v ON m.id_vehiculo = v.id_vehiculo
WHERE m.estado = 'Pendiente' ORDER BY m.fecha_programada ASC;

-- 6.3 Mantenimientos agrupados por tipo
SELECT tipo_mantenimiento, COUNT(*) total FROM mantenimiento GROUP BY tipo_mantenimiento;

-- 6.4 Costo total invertido en mantenimientos completados
SELECT SUM(costo) total_invertido FROM mantenimiento WHERE estado = 'Completado';

-- 6.5 Mantenimientos de un vehículo específico
SELECT * FROM mantenimiento WHERE id_vehiculo = 4 ORDER BY fecha_programada DESC;

-- ============================================
-- 7. FLOTAS
-- ============================================

-- 7.1 Flotas con cantidad de vehículos asociados
SELECT f.*, COUNT(v.id_vehiculo) total_vehiculos
FROM flota f LEFT JOIN vehiculo v ON f.id_flota = v.id_flota
GROUP BY f.id_flota ORDER BY total_vehiculos DESC;

-- 7.2 Solo flotas activas
SELECT * FROM flota WHERE activo = TRUE;

-- 7.3 Vehículos de una flota específica
SELECT v.* FROM vehiculo v WHERE v.id_flota = 1;

-- 7.4 Flota con más vehículos
SELECT f.nombre_empresa, COUNT(v.id_vehiculo) total
FROM flota f JOIN vehiculo v ON f.id_flota = v.id_flota
GROUP BY f.id_flota ORDER BY total DESC LIMIT 1;

-- ============================================
-- 8. PLANTAS DE PRODUCCIÓN
-- ============================================

-- 8.1 Plantas con vehículos fabricados
SELECT p.*, COUNT(v.id_vehiculo) total_vehiculos
FROM planta_produccion p LEFT JOIN vehiculo v ON p.id_planta = v.id_planta
GROUP BY p.id_planta;

-- 8.2 Capacidad utilizada por planta
SELECT p.nombre_planta, p.capacidad_mensual, COUNT(v.id_vehiculo) fabricados,
  ROUND(COUNT(v.id_vehiculo) * 100.0 / p.capacidad_mensual, 1) porcentaje_uso
FROM planta_produccion p LEFT JOIN vehiculo v ON p.id_planta = v.id_planta
GROUP BY p.id_planta;

-- ============================================
-- 9. USUARIOS
-- ============================================

-- 9.1 Todos los usuarios con su rol
SELECT u.*, r.nombre_rol FROM usuario u JOIN rol_usuario r ON u.id_rol = r.id_rol;

-- 9.2 Solo usuarios activos
SELECT u.nombre_completo, u.email, r.nombre_rol
FROM usuario u JOIN rol_usuario r ON u.id_rol = r.id_rol
WHERE u.estado = 'Activo';

-- 9.3 Cuántos usuarios hay por rol
SELECT r.nombre_rol, COUNT(u.id_usuario) total
FROM rol_usuario r LEFT JOIN usuario u ON r.id_rol = u.id_rol
GROUP BY r.id_rol;

-- ============================================
-- 10. REPORTES CRUZADOS
-- ============================================

-- 10.1 Vehículos con su última prueba y resultado
SELECT v.id_vehiculo, v.vin, v.modelo, v.estado,
  MAX(p.fecha) ultima_prueba, p2.resultado
FROM vehiculo v
LEFT JOIN prueba p ON v.id_vehiculo = p.id_vehiculo
LEFT JOIN prueba p2 ON v.id_vehiculo = p2.id_vehiculo
  AND p2.fecha = (SELECT MAX(fecha) FROM prueba WHERE id_vehiculo = v.id_vehiculo)
GROUP BY v.id_vehiculo;

-- 10.2 Mantenimientos vencidos (no completados y fecha pasada)
SELECT v.vin, v.modelo, m.tipo_mantenimiento, m.fecha_programada,
  DATEDIFF(CURDATE(), m.fecha_programada) dias_retraso
FROM vehiculo v
JOIN mantenimiento m ON v.id_vehiculo = m.id_vehiculo
WHERE m.estado IN ('Pendiente', 'En Proceso')
AND m.fecha_programada < CURDATE()
ORDER BY dias_retraso DESC;

-- 10.3 Actividad completa de un técnico/usuario (cambiá el ID)
SELECT 'prueba' modulo, p.id_prueba, p.fecha FROM prueba p WHERE p.id_usuario = 3
UNION ALL
SELECT 'mantenimiento', m.id_mantenimiento, m.fecha_programada FROM mantenimiento m WHERE m.id_usuario = 3
ORDER BY fecha DESC;

-- 10.4 Top 5 vehículos con más kilometraje
SELECT vin, modelo, kilometraje FROM vehiculo ORDER BY kilometraje DESC LIMIT 5;

-- 10.5 Distribución de niveles de autonomía
SELECT nivel_autonomia, COUNT(*) total FROM vehiculo GROUP BY nivel_autonomia;

-- ============================================
-- 11. AUDITORÍA (BITÁCORA)
-- ============================================

-- 11.1 Últimas 10 operaciones registradas
SELECT * FROM bitacora ORDER BY fecha_operacion DESC LIMIT 10;

-- 11.2 Operaciones agrupadas por usuario
SELECT u.nombre_completo, COUNT(b.id_registro) operaciones
FROM bitacora b JOIN usuario u ON b.id_usuario = u.id_usuario
GROUP BY b.id_usuario ORDER BY operaciones DESC;

-- ============================================
-- 12. VERIFICACIÓN POST-ACCIÓN
-- ============================================
-- Ejecutá la que corresponda después de crear/editar/eliminar

-- Último vehículo insertado o editado
SELECT * FROM vehiculo WHERE id_vehiculo = (SELECT MAX(id_vehiculo) FROM vehiculo);

-- Última prueba insertada
SELECT * FROM prueba WHERE id_prueba = (SELECT MAX(id_prueba) FROM prueba);

-- Último componente insertado
SELECT * FROM componente WHERE id_componente = (SELECT MAX(id_componente) FROM componente);

-- Último mantenimiento insertado
SELECT * FROM mantenimiento WHERE id_mantenimiento = (SELECT MAX(id_mantenimiento) FROM mantenimiento);

-- Última flota insertada
SELECT * FROM flota WHERE id_flota = (SELECT MAX(id_flota) FROM flota);

-- Última planta insertada
SELECT * FROM planta_produccion WHERE id_planta = (SELECT MAX(id_planta) FROM planta_produccion);

-- Último usuario creado
SELECT * FROM usuario WHERE id_usuario = (SELECT MAX(id_usuario) FROM usuario);
