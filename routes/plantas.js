const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const [plantas] = await db.query(
      `SELECT p.*, (SELECT COUNT(*) FROM vehiculo WHERE id_planta = p.id_planta) total_vehiculos
       FROM planta_produccion p ORDER BY p.nombre_planta`
    );
    res.render('plantas/index', { plantas, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar plantas', usuario: req.session.usuario });
  }
});

router.get('/nueva', requireAuth, (req, res) => {
  res.render('plantas/form', { planta: null, error: null, usuario: req.session.usuario });
});

router.post('/nueva', requireAuth, async (req, res) => {
  try {
    const { nombre_planta, ubicacion, capacidad_mensual, responsable_linea } = req.body;
    await db.query(
      'INSERT INTO planta_produccion (nombre_planta, ubicacion, capacidad_mensual, responsable_linea) VALUES (?, ?, ?, ?)',
      [nombre_planta, ubicacion, parseInt(capacidad_mensual), responsable_linea || null]
    );
    res.redirect('/plantas');
  } catch (err) {
    console.error(err);
    res.render('plantas/form', { planta: null, error: 'Error: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [plantas] = await db.query('SELECT * FROM planta_produccion WHERE id_planta = ?', [req.params.id]);
    if (plantas.length === 0) return res.status(404).render('error', { mensaje: 'Planta no encontrada', usuario: req.session.usuario });
    res.render('plantas/form', { planta: plantas[0], error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar planta', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { nombre_planta, ubicacion, capacidad_mensual, responsable_linea } = req.body;
    await db.query(
      'UPDATE planta_produccion SET nombre_planta=?, ubicacion=?, capacidad_mensual=?, responsable_linea=? WHERE id_planta=?',
      [nombre_planta, ubicacion, parseInt(capacidad_mensual), responsable_linea || null, parseInt(req.params.id)]
    );
    res.redirect('/plantas');
  } catch (err) {
    console.error(err);
    res.redirect('/plantas/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM planta_produccion WHERE id_planta = ?', [req.params.id]);
    res.redirect('/plantas');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar planta', usuario: req.session.usuario });
  }
});

module.exports = router;
