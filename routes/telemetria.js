const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    let query = `SELECT t.*, v.vin, v.modelo FROM telemetria t JOIN vehiculo v ON t.id_vehiculo = v.id_vehiculo`;
    const params = [];
    const condiciones = [];

    if (req.query.id_vehiculo && req.query.id_vehiculo !== '') {
      condiciones.push('t.id_vehiculo = ?');
      params.push(parseInt(req.query.id_vehiculo));
    }
    if (req.query.fecha_desde && req.query.fecha_desde !== '') {
      condiciones.push('t.fecha_hora >= ?');
      params.push(req.query.fecha_desde);
    }
    if (req.query.fecha_hasta && req.query.fecha_hasta !== '') {
      condiciones.push('t.fecha_hora <= ?');
      params.push(req.query.fecha_hasta + ' 23:59:59');
    }

    if (condiciones.length > 0) query += ' WHERE ' + condiciones.join(' AND ');
    query += ' ORDER BY t.fecha_hora DESC LIMIT 100';

    const [registros] = await db.query(query, params);
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');

    res.render('telemetria/index', { registros, vehiculos, filtros: req.query, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar telemetría', usuario: req.session.usuario });
  }
});

module.exports = router;
