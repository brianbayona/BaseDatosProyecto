const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    let query = `SELECT v.*, f.nombre_empresa, p.nombre_planta
                 FROM vehiculo v
                 JOIN flota f ON v.id_flota = f.id_flota
                 JOIN planta_produccion p ON v.id_planta = p.id_planta`;
    const params = [];
    const condiciones = [];

    if (req.query.estado && req.query.estado !== '') {
      condiciones.push('v.estado = ?');
      params.push(req.query.estado);
    }
    if (req.query.modelo && req.query.modelo !== '') {
      condiciones.push('v.modelo LIKE ?');
      params.push(`%${req.query.modelo}%`);
    }
    if (condiciones.length > 0) {
      query += ' WHERE ' + condiciones.join(' AND ');
    }
    query += ' ORDER BY v.id_vehiculo DESC';

    const [vehiculos] = await db.query(query, params);
    const [flotas] = await db.query('SELECT * FROM flota WHERE activo = TRUE');
    const [plantas] = await db.query('SELECT * FROM planta_produccion');

    res.render('vehiculos/index', { vehiculos, flotas, plantas, filtros: req.query, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar vehículos', usuario: req.session.usuario });
  }
});

router.get('/nuevo', requireAuth, async (req, res) => {
  try {
    const [flotas] = await db.query('SELECT * FROM flota WHERE activo = TRUE');
    const [plantas] = await db.query('SELECT * FROM planta_produccion');
    res.render('vehiculos/form', { vehiculo: null, flotas, plantas, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar formulario', usuario: req.session.usuario });
  }
});

router.post('/nuevo', requireAuth, async (req, res) => {
  try {
    const { vin, modelo, fabricante, anio, estado, nivel_autonomia, id_flota, id_planta } = req.body;
    await db.query(
      `INSERT INTO vehiculo (vin, modelo, fabricante, anio, estado, nivel_autonomia, id_flota, id_planta)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [vin, modelo, fabricante, parseInt(anio), estado || 'En Fabricación', parseInt(nivel_autonomia), parseInt(id_flota), parseInt(id_planta)]
    );
    res.redirect('/vehiculos');
  } catch (err) {
    console.error(err);
    const [flotas] = await db.query('SELECT * FROM flota WHERE activo = TRUE');
    const [plantas] = await db.query('SELECT * FROM planta_produccion');
    res.render('vehiculos/form', { vehiculo: null, flotas, plantas, error: 'Error al guardar: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [vehiculos] = await db.query('SELECT * FROM vehiculo WHERE id_vehiculo = ?', [req.params.id]);
    if (vehiculos.length === 0) return res.status(404).render('error', { mensaje: 'Vehículo no encontrado', usuario: req.session.usuario });
    const [flotas] = await db.query('SELECT * FROM flota WHERE activo = TRUE');
    const [plantas] = await db.query('SELECT * FROM planta_produccion');
    res.render('vehiculos/form', { vehiculo: vehiculos[0], flotas, plantas, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar vehículo', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { vin, modelo, fabricante, anio, estado, kilometraje, nivel_autonomia, id_flota, id_planta } = req.body;
    await db.query(
      `UPDATE vehiculo SET vin=?, modelo=?, fabricante=?, anio=?, estado=?, kilometraje=?, nivel_autonomia=?, id_flota=?, id_planta=?
       WHERE id_vehiculo=?`,
      [vin, modelo, fabricante, parseInt(anio), estado, parseFloat(kilometraje || 0), parseInt(nivel_autonomia), parseInt(id_flota), parseInt(id_planta), parseInt(req.params.id)]
    );
    res.redirect('/vehiculos');
  } catch (err) {
    console.error(err);
    res.redirect('/vehiculos/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM vehiculo WHERE id_vehiculo = ?', [req.params.id]);
    res.redirect('/vehiculos');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar vehículo: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/detalle/:id', requireAuth, async (req, res) => {
  try {
    const [vehiculos] = await db.query(
      `SELECT v.*, f.nombre_empresa, p.nombre_planta, p.ubicacion
       FROM vehiculo v
       JOIN flota f ON v.id_flota = f.id_flota
       JOIN planta_produccion p ON v.id_planta = p.id_planta
       WHERE v.id_vehiculo = ?`, [req.params.id]
    );
    if (vehiculos.length === 0) return res.status(404).render('error', { mensaje: 'Vehículo no encontrado', usuario: req.session.usuario });
    const [componentes] = await db.query('SELECT * FROM componente WHERE id_vehiculo = ?', [req.params.id]);
    const [pruebas] = await db.query(
      `SELECT p.*, u.nombre_completo FROM prueba p JOIN usuario u ON p.id_usuario = u.id_usuario WHERE p.id_vehiculo = ? ORDER BY p.fecha DESC`, [req.params.id]
    );
    const [telemetria] = await db.query('SELECT * FROM telemetria WHERE id_vehiculo = ? ORDER BY fecha_hora DESC LIMIT 10', [req.params.id]);
    const [mantenimientos] = await db.query(
      `SELECT m.*, u.nombre_completo FROM mantenimiento m JOIN usuario u ON m.id_usuario = u.id_usuario WHERE m.id_vehiculo = ? ORDER BY m.fecha_programada DESC`, [req.params.id]
    );
    res.render('vehiculos/detalle', { v: vehiculos[0], componentes, pruebas, telemetria, mantenimientos, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar detalle', usuario: req.session.usuario });
  }
});

module.exports = router;
