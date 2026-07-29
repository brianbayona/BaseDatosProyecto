const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const [totalVeh] = await db.query('SELECT COUNT(*) total FROM vehiculo');
    const [vehEstado] = await db.query('SELECT estado, COUNT(*) total FROM vehiculo GROUP BY estado');
    const [totalPruebas] = await db.query('SELECT COUNT(*) total FROM prueba');
    const [pruebasResultado] = await db.query('SELECT resultado, COUNT(*) total FROM prueba GROUP BY resultado');
    const [pendientes] = await db.query("SELECT COUNT(*) total FROM mantenimiento WHERE estado = 'Pendiente'");
    const [ultPruebas] = await db.query(
      `SELECT p.*, v.vin, v.modelo FROM prueba p JOIN vehiculo v ON p.id_vehiculo = v.id_vehiculo ORDER BY p.fecha DESC LIMIT 5`
    );
    const [ultTelemetria] = await db.query(
      `SELECT t.*, v.vin, v.modelo FROM telemetria t JOIN vehiculo v ON t.id_vehiculo = v.id_vehiculo ORDER BY t.fecha_hora DESC LIMIT 5`
    );
    const [alertasMant] = await db.query(
      `SELECT m.*, v.vin, v.modelo FROM mantenimiento m JOIN vehiculo v ON m.id_vehiculo = v.id_vehiculo WHERE m.estado != 'Completado' ORDER BY m.fecha_programada ASC LIMIT 5`
    );

    res.render('dashboard', {
      totalVeh: totalVeh[0].total,
      vehEstado,
      totalPruebas: totalPruebas[0].total,
      pruebasResultado,
      pendientes: pendientes[0].total,
      ultPruebas,
      ultTelemetria,
      alertasMant,
      usuario: req.session.usuario
    });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar dashboard', usuario: req.session.usuario });
  }
});

module.exports = router;
