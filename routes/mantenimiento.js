const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    let query = `SELECT m.*, v.vin, v.modelo, u.nombre_completo
                 FROM mantenimiento m
                 JOIN vehiculo v ON m.id_vehiculo = v.id_vehiculo
                 JOIN usuario u ON m.id_usuario = u.id_usuario`;
    const params = [];
    const condiciones = [];
    if (req.query.estado && req.query.estado !== '') {
      condiciones.push('m.estado = ?');
      params.push(req.query.estado);
    }
    if (condiciones.length > 0) query += ' WHERE ' + condiciones.join(' AND ');
    query += ' ORDER BY m.fecha_programada DESC';
    const [registros] = await db.query(query, params);
    res.render('mantenimiento/index', { registros, filtros: req.query, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar mantenimientos', usuario: req.session.usuario });
  }
});

router.get('/nuevo', requireAuth, async (req, res) => {
  try {
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('mantenimiento/form', { mantenimiento: null, vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar formulario', usuario: req.session.usuario });
  }
});

router.post('/nuevo', requireAuth, async (req, res) => {
  try {
    const { fecha_programada, tipo_mantenimiento, descripcion, costo, estado, id_vehiculo } = req.body;
    const id_usuario = req.session.usuario.id_usuario;
    await db.query(
      `INSERT INTO mantenimiento (fecha_programada, tipo_mantenimiento, descripcion, costo, estado, id_vehiculo, id_usuario)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fecha_programada, tipo_mantenimiento, descripcion || null, costo ? parseFloat(costo) : null, estado || 'Pendiente', parseInt(id_vehiculo), id_usuario]
    );
    res.redirect('/mantenimiento');
  } catch (err) {
    console.error(err);
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('mantenimiento/form', { mantenimiento: null, vehiculos, error: 'Error: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [registros] = await db.query('SELECT * FROM mantenimiento WHERE id_mantenimiento = ?', [req.params.id]);
    if (registros.length === 0) return res.status(404).render('error', { mensaje: 'Mantenimiento no encontrado', usuario: req.session.usuario });
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('mantenimiento/form', { mantenimiento: registros[0], vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar mantenimiento', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { fecha_programada, tipo_mantenimiento, descripcion, costo, estado, id_vehiculo } = req.body;
    await db.query(
      `UPDATE mantenimiento SET fecha_programada=?, tipo_mantenimiento=?, descripcion=?, costo=?, estado=?, id_vehiculo=?
       WHERE id_mantenimiento=?`,
      [fecha_programada, tipo_mantenimiento, descripcion || null, costo ? parseFloat(costo) : null, estado, parseInt(id_vehiculo), parseInt(req.params.id)]
    );
    res.redirect('/mantenimiento');
  } catch (err) {
    console.error(err);
    res.redirect('/mantenimiento/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM mantenimiento WHERE id_mantenimiento = ?', [req.params.id]);
    res.redirect('/mantenimiento');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar mantenimiento', usuario: req.session.usuario });
  }
});

module.exports = router;
