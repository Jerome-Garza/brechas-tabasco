const express = require('express');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// TU URL DE RAILWAY DIRECTA
const pool = new Pool({
  connectionString: "postgresql://postgres:bCezDcHLhujdtzvmRfDbQFqkjLrytPfz@ballast.proxy.rlwy.net:10044/railway",
  ssl: { rejectUnauthorized: false }
});

app.set('view engine', 'ejs');
app.use(express.static('public'));

// Ruta principal
app.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT clues, nombre_hospital, nivel_atencion, latitud, longitud
      FROM "Brechas"
      WHERE latitud IS NOT NULL AND longitud IS NOT NULL
        AND latitud != 0 AND longitud != 0
      ORDER BY clues
    `);
    res.render('index', { clues: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error conectando a la base de datos");
  }
});

app.listen(PORT, () => {
  console.log(`App corriendo en https://localhost:${PORT}`);
});