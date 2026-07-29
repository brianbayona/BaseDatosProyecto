const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  res.render('reportes/index', { usuario: req.session.usuario, datos: null, tipo: null });
});

router.get('/vehiculos-estado', requireAuth, async (req, res) => {
  try {
    const [datos] = await db.query('SELECT estado, COUNT(*) total FROM vehiculo GROUP BY estado ORDER BY total DESC');
    res.render('reportes/index', { usuario: req.session.usuario, datos, tipo: 'vehiculos-estado' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al generar reporte', usuario: req.session.usuario });
  }
});

router.get('/pruebas-resultado', requireAuth, async (req, res) => {
  try {
    const [datos] = await db.query('SELECT resultado, COUNT(*) total FROM prueba GROUP BY resultado ORDER BY total DESC');
    res.render('reportes/index', { usuario: req.session.usuario, datos, tipo: 'pruebas-resultado' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al generar reporte', usuario: req.session.usuario });
  }
});

router.get('/flotas-vehiculos', requireAuth, async (req, res) => {
  try {
    const [datos] = await db.query(
      `SELECT f.nombre_empresa, f.pais, COUNT(v.id_vehiculo) total_vehiculos
       FROM flota f LEFT JOIN vehiculo v ON f.id_flota = v.id_flota
       GROUP BY f.id_flota ORDER BY total_vehiculos DESC`
    );
    res.render('reportes/index', { usuario: req.session.usuario, datos, tipo: 'flotas-vehiculos' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al generar reporte', usuario: req.session.usuario });
  }
});

router.get('/mantenimientos-pendientes', requireAuth, async (req, res) => {
  try {
    const [datos] = await db.query(
      `SELECT v.vin, v.modelo, m.tipo_mantenimiento, m.fecha_programada, m.costo
       FROM mantenimiento m JOIN vehiculo v ON m.id_vehiculo = v.id_vehiculo
       WHERE m.estado IN ('Pendiente', 'En Proceso')
       ORDER BY m.fecha_programada ASC`
    );
    res.render('reportes/index', { usuario: req.session.usuario, datos, tipo: 'mantenimientos-pendientes' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al generar reporte', usuario: req.session.usuario });
  }
});

router.get('/vehiculos-detalle', requireAuth, async (req, res) => {
  try {
    const [datos] = await db.query(
      `SELECT v.vin, v.modelo, v.fabricante, v.anio, v.estado, v.kilometraje, v.nivel_autonomia,
              f.nombre_empresa, p.nombre_planta
       FROM vehiculo v
       JOIN flota f ON v.id_flota = f.id_flota
       JOIN planta_produccion p ON v.id_planta = p.id_planta
       ORDER BY v.id_vehiculo`
    );
    res.render('reportes/index', { usuario: req.session.usuario, datos, tipo: 'vehiculos-detalle' });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al generar reporte', usuario: req.session.usuario });
  }
});

module.exports = router;
