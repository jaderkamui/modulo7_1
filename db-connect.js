const { Pool } = require('pg');

// Configuración del Pool (usa variables de entorno en producción)
const pool = new Pool({
  user: 'postgres',             // tu usuario (por defecto 'postgres')
  host: 'localhost',            // o '127.0.0.1'
  database: 'modulo6',     // ← el nombre que creaste en pgAdmin
  password: '2525',                 // tu contraseña (vacía si no pusiste)
  port: 5432,                   // puerto por defecto de PostgreSQL
  // ssl: { rejectUnauthorized: false } // solo si usas base remota con SSL
});

async function verificarConexion() {
  let client;
  try {
    client = await pool.connect();
    
    console.log('¡Conexión exitosa a PostgreSQL!');
    console.log('Base de datos:', 'Modulo6');  // o el nombre que creaste
    console.log('Usuario:', 'postgres');
    console.log('Host:', 'localhost');
    
    // Prueba de consulta simple
    const res = await client.query('SELECT VERSION() AS version');
    console.log('Versión de PostgreSQL:', res.rows[0].version);
    
  } catch (err) {
    console.error('Error al conectar a PostgreSQL:');
    console.error('Mensaje:', err.message);
    if (err.code) console.error('Código de error:', err.code);
    console.error('Error completo:', err);
  } finally {
    if (client) {
      client.release();
      console.log('Cliente liberado del pool.');
    }
  }
}

// Ejecutar
verificarConexion()
  .catch(err => console.error('Error inesperado:', err));