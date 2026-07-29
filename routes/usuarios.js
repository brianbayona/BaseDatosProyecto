const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { requireAuth, requireRol } = require('../middleware/auth');
const bcrypt = require('bcryptjs');

router.get('/', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    const [usuarios] = await db.query(
      `SELECT u.*, r.nombre_rol FROM usuario u JOIN rol_usuario r ON u.id_rol = r.id_rol ORDER BY u.creado_en DESC`
    );
    const [roles] = await db.query('SELECT * FROM rol_usuario');
    res.render('usuarios/index', { usuarios, roles, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar usuarios', usuario: req.session.usuario });
  }
});

router.get('/nuevo', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    const [roles] = await db.query('SELECT * FROM rol_usuario');
    res.render('usuarios/form', { user: null, roles, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar formulario', usuario: req.session.usuario });
  }
});

router.post('/nuevo', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    const { nombre_completo, email, password, id_rol, estado } = req.body;
    const password_hash = bcrypt.hashSync(password, 10);
    await db.query(
      'INSERT INTO usuario (nombre_completo, email, password_hash, id_rol, estado) VALUES (?, ?, ?, ?, ?)',
      [nombre_completo, email, password_hash, parseInt(id_rol), estado || 'Activo']
    );
    res.redirect('/usuarios');
  } catch (err) {
    console.error(err);
    const [roles] = await db.query('SELECT * FROM rol_usuario');
    res.render('usuarios/form', { user: null, roles, error: 'Error: ' + err.message, usuario: req.session.usuario });
  }
});

router.get('/editar/:id', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    const [users] = await db.query('SELECT * FROM usuario WHERE id_usuario = ?', [req.params.id]);
    if (users.length === 0) return res.status(404).render('error', { mensaje: 'Usuario no encontrado', usuario: req.session.usuario });
    const [roles] = await db.query('SELECT * FROM rol_usuario');
    res.render('usuarios/form', { user: users[0], roles, error: null, usuario: req.session.usuario });
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al cargar usuario', usuario: req.session.usuario });
  }
});

router.post('/editar/:id', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    const { nombre_completo, email, password, id_rol, estado } = req.body;
    if (password && password.trim() !== '') {
      const password_hash = bcrypt.hashSync(password, 10);
      await db.query(
        'UPDATE usuario SET nombre_completo=?, email=?, password_hash=?, id_rol=?, estado=? WHERE id_usuario=?',
        [nombre_completo, email, password_hash, parseInt(id_rol), estado, parseInt(req.params.id)]
      );
    } else {
      await db.query(
        'UPDATE usuario SET nombre_completo=?, email=?, id_rol=?, estado=? WHERE id_usuario=?',
        [nombre_completo, email, parseInt(id_rol), estado, parseInt(req.params.id)]
      );
    }
    res.redirect('/usuarios');
  } catch (err) {
    console.error(err);
    res.redirect('/usuarios/editar/' + req.params.id);
  }
});

router.get('/eliminar/:id', requireAuth, requireRol('Administrador'), async (req, res) => {
  try {
    await db.query('DELETE FROM usuario WHERE id_usuario = ?', [req.params.id]);
    res.redirect('/usuarios');
  } catch (err) {
    console.error(err);
    res.status(500).render('error', { mensaje: 'Error al eliminar usuario', usuario: req.session.usuario });
  }
});

module.exports = router;
