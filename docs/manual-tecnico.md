# Manual Técnico - AutoGest

## 1. Información del Proyecto

| Campo | Descripción |
|---|---|
| Nombre del Sistema | AutoGest - Sistema de Gestión de Automóviles Autónomos |
| Versión | 1.0.0 |
| Base de Datos | db_sistema_autos_autonomos |
| Puerto del Servidor | 3000 |
| Fecha de Desarrollo | Julio 2026 |

## 2. Requisitos del Sistema

### Hardware Recomendado
- Procesador: 2.0 GHz o superior
- Memoria RAM: 4 GB mínimo
- Disco Duro: 500 MB de espacio libre

### Software Requerido
- Node.js 18.x o superior
- MySQL 8.0 o superior
- Navegador web moderno (Chrome, Firefox, Edge)

## 3. Estructura del Proyecto

```
proyecto_autonomos/
├── server.js                  # Punto de entrada del servidor Express
├── seed.js                    # Script de actualización de contraseñas
├── package.json               # Configuración de dependencias
├── config/
│   └── db.js                  # Pool de conexión a MySQL
├── middleware/
│   └── auth.js                # Middleware de autenticación y control de roles
├── routes/
│   ├── auth.js                # Rutas de inicio de sesión
│   ├── dashboard.js           # Dashboard con KPIs
│   ├── vehiculos.js           # CRUD de vehículos
│   ├── pruebas.js             # CRUD de pruebas
│   ├── componentes.js         # CRUD de componentes
│   ├── telemetria.js          # Visualización de telemetría
│   ├── mantenimiento.js       # CRUD de mantenimientos
│   ├── flotas.js              # CRUD de flotas
│   ├── plantas.js             # CRUD de plantas de producción
│   ├── usuarios.js            # CRUD de usuarios (solo administrador)
│   └── reportes.js            # Generación de reportes
├── views/                     # Plantillas EJS
│   ├── partials/              # Componentes reutilizables (header, sidebar, footer)
│   ├── index.ejs              # Página de inicio pública
│   ├── login.ejs              # Pantalla de inicio de sesión
│   ├── dashboard.ejs          # Panel principal
│   ├── vehiculos/             # Vistas del módulo vehículos
│   ├── pruebas/               # Vistas del módulo pruebas
│   ├── componentes/           # Vistas del módulo componentes
│   ├── telemetria/            # Vistas del módulo telemetría
│   ├── mantenimiento/         # Vistas del módulo mantenimiento
│   ├── flotas/                # Vistas del módulo flotas
│   ├── plantas/               # Vistas del módulo plantas
│   ├── usuarios/              # Vistas del módulo usuarios
│   └── reportes/              # Vistas del módulo reportes
├── public/
│   ├── css/
│   │   └── style.css          # Hoja de estilos completa
│   └── js/
│       └── main.js            # Scripts del lado del cliente
└── docs/
    ├── manual-tecnico.md      # Este documento
    └── manual-usuario.md      # Manual de usuario
```

## 4. Arquitectura de la Base de Datos

### Esquema General
La base de datos `db_sistema_autos_autonomos` cuenta con 10 tablas:

1. **rol_usuario** - Roles del sistema (Administrador, Ingeniero, Técnico, etc.)
2. **usuario** - Usuarios del sistema con credenciales
3. **flota** - Empresas de transporte registradas
4. **planta_produccion** - Plantas de fabricación de vehículos
5. **vehiculo** - Automóviles autónomos registrados
6. **componente** - Componentes instalados en cada vehículo
7. **prueba** - Pruebas realizadas a los vehículos
8. **telemetria** - Datos de telemetría en tiempo real
9. **mantenimiento** - Órdenes de mantenimiento
10. **bitacora** - Registro de auditoría de operaciones

### Diagrama de Relaciones
- usuario → rol_usuario (N:1)
- vehiculo → flota (N:1)
- vehiculo → planta_produccion (N:1)
- componente → vehiculo (N:1)
- prueba → vehiculo (N:1), prueba → usuario (N:1)
- telemetria → vehiculo (N:1)
- mantenimiento → vehiculo (N:1), mantenimiento → usuario (N:1)
- bitacora → usuario (N:1)

## 5. Stack Tecnológico

| Capa | Tecnología | Versión |
|---|---|---|
| Backend | Node.js con Express | 4.18.x |
| Motor de Plantillas | EJS | 3.1.x |
| Base de Datos | MySQL - mysql2 | 3.6.x |
| Sesiones | express-session | 1.17.x |
| Encriptación | bcryptjs | 2.4.x |
| Frontend | HTML5 + CSS3 + JavaScript | Estándar |

## 6. Configuración de Conexión a Base de Datos

Archivo: `config/db.js`
```javascript
const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: 'root',
  database: 'db_sistema_autos_autonomos',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

## 7. Instalación y Despliegue

### Paso 1: Clonar o copiar el proyecto
```
ubicar la carpeta proyecto_autonomos en el servidor
```

### Paso 2: Instalar dependencias
```bash
cd proyecto_autonomos
npm install
```

### Paso 3: Configurar base de datos
Ejecutar el script SQL en MySQL Workbench:
```
(BASE DE DATOS) Actividad 3.3 Proyecto Final.sql
```

### Paso 4: Actualizar contraseñas
```bash
node seed.js
```

### Paso 5: Iniciar servidor
```bash
npm start
```

### Paso 6: Acceder al sistema
```
http://127.0.0.1:3000
```

## 8. Endpoints de la API

| Método | Ruta | Descripción | Autenticación |
|---|---|---|---|
| GET | / | Página de inicio pública | No |
| GET | /login | Formulario de inicio de sesión | No |
| POST | /login | Procesar inicio de sesión | No |
| GET | /logout | Cerrar sesión | Sí |
| GET | /dashboard | Panel principal con KPIs | Sí |
| GET | /vehiculos | Listado de vehículos | Sí |
| GET | /vehiculos/nuevo | Formulario nuevo vehículo | Sí |
| POST | /vehiculos/nuevo | Guardar nuevo vehículo | Sí |
| GET | /vehiculos/editar/:id | Formulario editar vehículo | Sí |
| POST | /vehiculos/editar/:id | Actualizar vehículo | Sí |
| GET | /vehiculos/eliminar/:id | Eliminar vehículo | Sí |
| GET | /vehiculos/detalle/:id | Detalle completo del vehículo | Sí |
| ... | ... | Rutas similares para pruebas, componentes, etc. | Sí |
| GET | /reportes/* | Reportes del sistema | Sí |
| GET | /usuarios/* | Gestión de usuarios (solo Admin) | Sí + Rol Admin |

## 9. Seguridad

- Contraseñas almacenadas con hash bcrypt (10 rondas)
- Sesiones HTTP con cookie segura
- Middleware de autenticación en todas las rutas protegidas
- Control de acceso basado en roles (RBAC)
- Protección contra acceso directo a rutas no autorizadas
- Validación de datos en el servidor

## 10. Mantenimiento

### Respaldos de Base de Datos
```sql
mysqldump -u root -p db_sistema_autos_autonomos > respaldo.sql
```

### Restauración
```sql
mysql -u root -p db_sistema_autos_autonomos < respaldo.sql
```

### Logs del Servidor
El servidor imprime mensajes de error en la consola. Para producción se recomienda usar un gestor de logs como Winston.
