function requireAuth(req, res, next) {
  if (!req.session.usuario) {
    return res.redirect('/login');
  }
  next();
}

function requireRol(...roles) {
  return (req, res, next) => {
    if (!req.session.usuario) {
      return res.redirect('/login');
    }
    if (!roles.includes(req.session.usuario.nombre_rol)) {
      return res.status(403).render('error', {
        mensaje: 'No tienes permisos para acceder a esta sección.',
        usuario: req.session.usuario
      });
    }
    next();
  };
}

module.exports = { requireAuth, requireRol };
