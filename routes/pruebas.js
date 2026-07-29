const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    let query = `SELECT p.*, v.vin, v.modelo, u.nombre_completo
                 FROM prueba p
                 JOIN vehiculo v ON p.id_vehiculo = v.id_vehiculo
                 JOIN usuario u ON p.id_usuario = u.id_usuario`;
    const params = [];
    const condiciones = [];
    if (req.query.tipo && req.query.tipo !== '') {
      condiciones.push('p.tipo = ?');
      params.push(req.query.tipo);
    }
    if (req.query.resultado && req.query.resultado !== '') {
      condiciones.push('p.resultado = ?');
      params.push(req.query.resultado);
    }
    if (condiciones.length > 0) query += ' WHERE ' + condiciones.join(' AND ');
    query += ' ORDER BY p.fecha DESC';
    const [pruebas] = await db.query(query, params);
    res.render('pruebas/index', { pruebas, filtros: req.query, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar pruebas', usuario: req.session.usuario });
  }
});

router.get('/nueva', requireAuth, async (req, res) => {
  try {
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('pruebas/form', { prueba: null, vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar formulario', usuario: req.session.usuario });
  }
});

router.post('/nueva', requireAuth, async (req, res) => {
  try {
    const { fecha, tipo, resultado, id_certificado, observaciones, id_vehiculo } = req.body;
    const id_usuario = req.session.usuario.id_usuario;
    await db.query(
      `INSERT INTO prueba (fecha, tipo, resultado, id_certificado, observaciones, id_vehiculo, id_usuario)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fecha, tipo, resultado, id_certificado || null, observaciones || null, parseInt(id_vehiculo), id_usuario]
    );
    res.redirect('/pruebas');
  } catch (err) {
    console.error(err);
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('pruebas/form', { prueba: null, vehiculos, error: 'Error al guardar: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, async (req, res) => {
  try {
    const [pruebas] = await db.query('SELECT * FROM prueba WHERE id_prueba = ?', [req.params.id]);
    if (pruebas.length === 0) return res.status(404).render('error', { mensaje: 'Prueba no encontrada', usuario: req.session.usuario });
    const [vehiculos] = await db.query('SELECT id_vehiculo, vin, modelo FROM vehiculo');
    res.render('pruebas/form', { prueba: pruebas[0], vehiculos, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar prueba', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, async (req, res) => {
  try {
    const { fecha, tipo, resultado, id_certificado, observaciones, id_vehiculo } = req.body;
    await db.query(
      `UPDATE prueba SET fecha=?, tipo=?, resultado=?, id_certificado=?, observaciones=?, id_vehiculo=?
       WHERE id_prueba=?`,
      [fecha, tipo, resultado, id_certificado || null, observaciones || null, parseInt(id_vehiculo), parseInt(req.params.id)]
    );
    res.redirect('/pruebas');
  } catch (err) {
    console.error(err);
    res.redirect('/pruebas/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, async (req, res) => {
  try {
    await db.query('DELETE FROM prueba WHERE id_prueba = ?', [req.params.id]);
    res.redirect('/pruebas');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar prueba', usuario: req.session.usuario });
  }
});

module.exports = router;
