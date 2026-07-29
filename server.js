const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./config/db');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: 's3cr3t0AutosAutonomos2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 8 * 60 * 60 * 1000 }
}));

app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  const segment = req.path.split('/')[1] || '';
  res.locals.currentPage = segment;
  next();
});

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const vehiculosRoutes = require('./routes/vehiculos');
const pruebasRoutes = require('./routes/pruebas');
const componentesRoutes = require('./routes/componentes');
const telemetriaRoutes = require('./routes/telemetria');
const mantenimientoRoutes = require('./routes/mantenimiento');
const flotasRoutes = require('./routes/flotas');
const plantasRoutes = require('./routes/plantas');
const usuariosRoutes = require('./routes/usuarios');
const reportesRoutes = require('./routes/reportes');

app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/vehiculos', vehiculosRoutes);
app.use('/pruebas', pruebasRoutes);
app.use('/componentes', componentesRoutes);
app.use('/telemetria', telemetriaRoutes);
app.use('/mantenimiento', mantenimientoRoutes);
app.use('/flotas', flotasRoutes);
app.use('/plantas', plantasRoutes);
app.use('/usuarios', usuariosRoutes);
app.use('/reportes', reportesRoutes);

app.get('/', async (req, res) => {
  if (req.session.usuario) {
    return res.redirect('/dashboard');
  }
  try {
    const [totalVeh] = await db.query('SELECT COUNT(*) total FROM vehiculo');
    const [totalPruebas] = await db.query('SELECT COUNT(*) total FROM prueba');
    const [totalFlotas] = await db.query('SELECT COUNT(*) total FROM flota');
    const [totalPlantas] = await db.query('SELECT COUNT(*) total FROM planta_produccion');
    const [pendientes] = await db.query("SELECT COUNT(*) total FROM mantenimiento WHERE estado != 'Completado'");
    const [listos] = await db.query("SELECT COUNT(*) total FROM vehiculo WHERE estado = 'Listo para Operación'");
    res.render('index', {
      totalVeh: totalVeh[0].total,
      totalPruebas: totalPruebas[0].total,
      totalFlotas: totalFlotas[0].total,
      totalPlantas: totalPlantas[0].total,
      pendientes: pendientes[0].total,
      listos: listos[0].total
    });
  } catch (err) {
    console.error(err);
    res.render('index', { totalVeh: 0, totalPruebas: 0, totalFlotas: 0, totalPlantas: 0, pendientes: 0, listos: 0 });
  }
});

app.use((req, res) => {
  res.status(404).render('error', { mensaje: 'Página no encontrada', usuario: req.session.usuario || null });
});

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
app.listen(PORT, HOST, () => {
  console.log(`Servidor corriendo en:`);
  console.log(`  Local:    http://127.0.0.1:${PORT}`);
  console.log(`  Red:      http://0.0.0.0:${PORT}`);
  console.log(`  Accesible desde cualquier dispositivo en la misma red`);
});
