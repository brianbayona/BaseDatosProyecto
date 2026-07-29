const bcrypt = require('bcryptjs');
const db = require('./config/db');

const usuarios = [
  { email: 'carlos.mendoza@autonomous.com', password: 'admin123' },
  { email: 'laura.gomez@factory.com', password: 'factory123' },
  { email: 'andres.parra@tests.com', password: 'test123' },
  { email: 'sofia.ramirez@fleettrans.com', password: 'fleet123' },
  { email: 'miguel.torres@transito.gov.co', password: 'transito123' },
  { email: 'diana.rojas@clientmail.com', password: 'cliente123' },
  { email: 'jorge.cardenas@support.com', password: 'support123' },
  { email: 'valeria.ruiz@quality.com', password: 'quality123' },
  { email: 'esteban.morales@logistics.com', password: 'logistics123' },
  { email: 'camila.ospina@analytics.com', password: 'analytics123' }
];

async function seed() {
  for (const u of usuarios) {
    const hash = bcrypt.hashSync(u.password, 10);
    await db.query('UPDATE usuario SET password_hash = ? WHERE email = ?', [hash, u.email]);
    console.log('Actualizado:', u.email);
  }
  console.log('Contraseñas actualizadas correctamente.');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
