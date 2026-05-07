const readline = require('node:readline');

// Crear la interfaz de lectura y escritura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Hacer una pregunta
rl.question('¿Cuál es el nombre de tu animal favorito? ', (respuesta) => {
  console.log(`El nombre de tu animal favorito es, ${respuesta} yes muy interesante!`);
  
  // Cerrar la interfaz
  rl.close();
});