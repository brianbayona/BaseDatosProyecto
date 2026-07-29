const express = require('express');
const router = express.Router();
const db = require('../config/db');
const bcrypt = require('bcryptjs');

router.get('/login', (req, res) => {
  if (req.session.usuario) return res.redirect('/dashboard');
  res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query(
      `SELECT u.*, r.nombre_rol FROM usuario u
       JOIN rol_usuario r ON u.id_rol = r.id_rol
       WHERE u.email = ? AND u.estado = 'Activo'`,
      [email]
    );
    if (rows.length === 0) {
      return res.render('login', { error: 'Credenciales inválidas' });
    }
    const usuario = rows[0];
    const valid = bcrypt.compareSync(password, usuario.password_hash);
    if (!valid) {
      return res.render('login', { error: 'Credenciales inválidas' });
    }
    req.session.usuario = {
      id_usuario: usuario.id_usuario,
      nombre_completo: usuario.nombre_completo,
      email: usuario.email,
      nombre_rol: usuario.nombre_rol
    };
    res.redirect('/dashboard');
  } catch (err) {
    console.error(err);
    res.render('login', { error: 'Error del servidor' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;
