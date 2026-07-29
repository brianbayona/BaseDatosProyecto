const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const [flotas] = await db.query(
      `SELECT f.*, (SELECT COUNT(*) FROM vehiculo WHERE id_flota = f.id_flota) total_vehiculos
       FROM flota f ORDER BY f.fecha_registro DESC`
    );
    res.render('flotas/index', { flotas, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar flotas', usuario: req.session.usuario });
  }
});

router.get('/nueva', requireAuth, (req, res) => {
  res.render('flotas/form', { flota: null, error: null, usuario: req.session.usuario });
});

router.post('/nueva', requireAuth, async (req, res) => {
  try {
    const { nombre_empresa, representante, pais, contacto_comercial, fecha_registro } = req.body;
    await db.query(
      'INSERT INTO flota (nombre_empresa, representante, pais, contacto_comercial, fecha_registro) VALUES (?, ?, ?, ?, ?)',
      [nombre_empresa, representante, pais, contacto_comercial || null, fecha_registro]
    );
    res.redirect('/flotas');
  } catch (err) {
    console.error(err);
    res.render('flotas/form', { flota: null, error: 'Error: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [flotas] = await db.query('SELECT * FROM flota WHERE id_flota = ?', [req.params.id]);
    if (flotas.length === 0) return res.status(404).render('error', { mensaje: 'Flota no encontrada', usuario: req.session.usuario });
    res.render('flotas/form', { flota: flotas[0], error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar flota', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { nombre_empresa, representante, pais, contacto_comercial, fecha_registro, activo } = req.body;
    await db.query(
      'UPDATE flota SET nombre_empresa=?, representante=?, pais=?, contacto_comercial=?, fecha_registro=?, activo=? WHERE id_flota=?',
      [nombre_empresa, representante, pais, contacto_comercial || null, fecha_registro, activo === 'on' || activo === true ? 1 : 0, parseInt(req.params.id)]
    );
    res.redirect('/flotas');
  } catch (err) {
    console.error(err);
    res.redirect('/flotas/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM flota WHERE id_flota = ?', [req.params.id]);
    res.redirect('/flotas');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar flota: ' + err.message, usuario: req.session.usuario });
  }
});

module.exports = router;
