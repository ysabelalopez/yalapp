// app.js
require('dotenv').config(); // Carga las variables del .env

const express = require('express');
const app = express();

const PORT = process.env.PORT || 3127;
const PREFERRED_GENRE = process.env.DEFAULT_GENRE;
const PREFERRED_COUNTRY = process.env.DEFAULT_COUNTRY;

// Ejemplo de uso en una ruta
app.get('/peliculas', (req, res) => {
  res.json({
    mensaje: `Mostrando películas de ${PREFERRED_GENRE} de ${PREFERRED_COUNTRY}`,
    filtros: {
      genero: PREFERRED_GENRE,
      pais: PREFERRED_COUNTRY,
      minRating: process.env.MIN_RATING
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Clasificando por: ${PREFERRED_GENRE} - ${PREFERRED_COUNTRY}`);
});