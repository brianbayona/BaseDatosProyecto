const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    let query = `SELECT c.*, v.vin, v.modelo FROM componente c JOIN vehiculo v ON c.id_vehiculo = v.id_vehiculo`;
    const params = [];
    if (req.query.id_vehiculo && req.query.id_vehiculo !== '') {
      query += ' WHERE c.id_vehiculo = ?';
      params.push(parseInt(req.query.id_vehiculo));
    }
    query += ' ORDER BY c.id_componente DESC';
    const [componentes] = await db.query(query, params);
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('componentes/index', { componentes, vehiculos, filtros: req.query, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar componentes', usuario: req.session.usuario });
  }
});

router.get('/nuevo', requireAuth, async (req, res) => {
  try {
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('componentes/form', { componente: null, vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar formulario', usuario: req.session.usuario });
  }
});

router.post('/nuevo', requireAuth, async (req, res) => {
  try {
    const { nombre, tipo, num_serie, proveedor, fecha_instalacion, estado, id_vehiculo } = req.body;
    await db.query(
      `INSERT INTO componente (nombre, tipo, num_serie, proveedor, fecha_instalacion, estado, id_vehiculo)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nombre, tipo, num_serie, proveedor, fecha_instalacion, estado || 'Operativo', parseInt(id_vehiculo)]
    );
    res.redirect('/componentes');
  } catch (err) {
    console.error(err);
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('componentes/form', { componente: null, vehiculos, error: 'Error: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [componentes] = await db.query('SELECT * FROM componente WHERE id_componente = ?', [req.params.id]);
    if (componentes.length === 0) return res.status(404).render('error', { mensaje: 'Componente no encontrado', usuario: req.session.usuario });
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('componentes/form', { componente: componentes[0], vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar componente', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { nombre, tipo, num_serie, proveedor, fecha_instalacion, estado, id_vehiculo } = req.body;
    await db.query(
      `UPDATE componente SET nombre=?, tipo=?, num_serie=?, proveedor=?, fecha_instalacion=?, estado=?, id_vehiculo=?
       WHERE id_componente=?`,
      [nombre, tipo, num_serie, proveedor, fecha_instalacion, estado, parseInt(id_vehiculo), parseInt(req.params.id)]
    );
    res.redirect('/componentes');
  } catch (err) {
    console.error(err);
    res.redirect('/componentes/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM componente WHERE id_componente = ?', [req.params.id]);
    res.redirect('/componentes');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar componente', usuario: req.session.usuario });
  }
});

module.exports = router;
