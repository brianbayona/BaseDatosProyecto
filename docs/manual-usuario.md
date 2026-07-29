# Manual de Usuario - AutoGest

## 1. Introducción

AutoGest es un sistema web para la gestión integral de automóviles autónomos. Permite a fabricantes, técnicos, gestores de flota, autoridades de tránsito y usuarios finales supervisar y controlar todos los aspectos del ciclo de vida de un vehículo autónomo: producción, pruebas, telemetría, mantenimiento y operación.

## 2. Requisitos de Acceso

- Navegador web actualizado (Chrome, Firefox, Edge)
- Credenciales de usuario proporcionadas por el administrador
- Conexión a la red del servidor

## 3. Inicio de Sesión

1. Abra su navegador y diríjase a `http://127.0.0.1:3000`
2. En la página de inicio, haga clic en **"Iniciar Sesión"**
3. Ingrese su correo electrónico y contraseña
4. Haga clic en **"Iniciar Sesión"**

### Usuarios de Prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | carlos.mendoza@autonomous.com | admin123 |
| Ingeniero Producción | laura.gomez@factory.com | factory123 |
| Técnico Pruebas | andres.parra@tests.com | test123 |
| Gestor de Flota | sofia.ramirez@fleettrans.com | fleet123 |
| Usuario Final | diana.rojas@clientmail.com | cliente123 |

## 4. Página de Inicio

La página principal del sistema muestra información general sobre el proyecto de automóviles autónomos, incluyendo:
- Una descripción del sistema
- Los módulos disponibles
- KPIs generales del sistema
- Acceso directo al inicio de sesión

## 5. Dashboard

Al iniciar sesión, verá el panel principal con:

### Indicadores Clave (KPIs)
- **Total Vehículos**: Número total de vehículos registrados
- **Total Pruebas**: Pruebas realizadas
- **Mantenimientos Pendientes**: Órdenes de mantenimiento por realizar
- **Vehículos por Estado**: Distribución según su estado actual

### Tablas Informativas
- **Últimas Pruebas**: Las 5 pruebas más recientes con su resultado
- **Alertas de Mantenimiento**: Mantenimientos vencidos o próximos
- **Última Telemetría**: Últimas lecturas de telemetría registradas

## 6. Módulo Vehículos

### Listar Vehículos
- Visualiza todos los vehículos registrados
- Filtre por estado (En Fabricación, Prueba, Listo para Operación, Mantenimiento, Inactivo)
- Filtre por modelo
- Columnas: VIN, Modelo, Fabricante, Año, Estado, Autonomía, Flota, Planta

### Registrar Nuevo Vehículo
1. Haga clic en **"+ Nuevo Vehículo"**
2. Complete: VIN (17 caracteres), Modelo, Fabricante, Año
3. Seleccione: Estado, Nivel de Autonomía (1-5), Flota, Planta
4. Haga clic en **"Guardar"**

### Ver Detalle
Haga clic en **"Ver"** para ver toda la información del vehículo:
- Información general
- Componentes instalados
- Historial de pruebas
- Última telemetría
- Mantenimientos realizados

### Editar y Eliminar
- Use los botones **"Editar"** y **"Eliminar"** en cada fila

## 7. Módulo Pruebas

### Listar Pruebas
- Filtre por tipo: Estática, Dinámica, IA-Autónoma, Calibración Sensores
- Filtre por resultado: Aprobado, Rechazado, Parcial, Aprobado con Observaciones

### Registrar Nueva Prueba
1. Seleccione el vehículo, fecha y tipo de prueba
2. Indique el resultado y número de certificado (opcional)
3. Agregue observaciones si es necesario (máximo 500 caracteres)
4. Guarde la prueba

### Certificados
Las pruebas aprobadas pueden asociarse a un número de certificado único para trazabilidad.

## 8. Módulo Componentes

### Listar Componentes
- Filtre por vehículo específico
- Tipos de componentes: Sensor, Cámara, Batería, LIDAR, Unidad Procesamiento IA, Radar

### Registrar Componente
1. Complete: Nombre, Tipo, Número de Serie, Proveedor
2. Fecha de instalación y estado inicial (Operativo, Falla, Reemplazo, Calibración)
3. Asocie al vehículo correspondiente

## 9. Módulo Telemetría

### Visualizar Datos
- Muestra velocidad, ubicación (latitud/longitud), nivel de batería y estado de conexión
- Filtre por vehículo y rango de fechas
- Máximo 100 registros por consulta

### Interpretación de Estados
- **Conectado**: Transmisión de datos normal
- **Intermitente**: Señal inestable
- **Desconectado**: Sin transmisión de datos

## 10. Módulo Mantenimiento

### Listar Mantenimientos
- Filtre por estado: Pendiente, En Proceso, Completado
- Los mantenimientos vencidos se resaltan en rojo

### Registrar Nuevo Mantenimiento
1. Seleccione el vehículo y fecha programada
2. Tipo: Preventivo, Correctivo, Actualización Firmware
3. Describa el trabajo a realizar
4. Indique el costo estimado (opcional)
5. Guarde la orden

### Actualizar Estado
Puede cambiar el estado a "En Proceso" o "Completado" editando la orden.

## 11. Módulo Flotas

Gestión de empresas de transporte que operan los vehículos autónomos.

### Campos
- Nombre de la empresa, Representante, País, Contacto comercial
- Fecha de registro, Estado activo/inactivo
- Muestra el total de vehículos asociados a cada flota

## 12. Módulo Plantas

Gestión de plantas de producción de vehículos autónomos.

### Campos
- Nombre de la planta, Ubicación
- Capacidad mensual de producción
- Responsable de línea
- Total de vehículos fabricados en la planta

## 13. Módulo Usuarios (Solo Administradores)

Visible únicamente para usuarios con rol "Administrador".

### Gestión de Usuarios
- Crear nuevos usuarios con roles específicos
- Editar información y roles de usuarios existentes
- Activar, suspender o desactivar usuarios
- Asignar contraseñas temporales

### Roles Disponibles
- Administrador, IngenieroProduccion, TecnicoPruebas, GestorFlota
- AuditorTransito, UsuarioFinal, SoporteTecnico
- SupervisorCalidad, OperadorLogistica, AnalistaDatos

## 14. Módulo Reportes

### Reportes Disponibles
1. **Vehículos por Estado** - Conteo de vehículos agrupados por estado
2. **Pruebas por Resultado** - Distribución de resultados de pruebas
3. **Vehículos por Flota** - Cantidad de vehículos por empresa
4. **Mantenimientos Pendientes** - Órdenes de mantenimiento activas
5. **Detalle Completo de Vehículos** - Información completa de todos los vehículos

### Generar Reporte
1. En la sección Reportes, haga clic en el tipo de reporte deseado
2. El sistema mostrará automáticamente los datos en formato de tabla

## 15. Cerrar Sesión

Haga clic en **"Cerrar Sesión"** en el menú lateral izquierdo para salir del sistema de forma segura.

## 16. Solución de Problemas

| Problema | Posible Causa | Solución |
|---|---|---|
| No carga la página | Servidor detenido | Ejecutar `npm start` en el proyecto |
| Error de conexión BD | MySQL no iniciado | Iniciar MySQL Workbench |
| Credenciales inválidas | Usuario inactivo | Contactar al administrador |
| Página no encontrada | Ruta incorrecta | Verificar la URL ingresada |
| Error al guardar | Datos inválidos | Revisar el formulario e intentar de nuevo |

## 17. Contacto de Soporte

Para incidencias técnicas, contacte al administrador del sistema o al equipo de soporte técnico.
