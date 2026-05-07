const express =require("express");
const app =express();
const port = 3127;

app.uso(express.json());

var pront = require('prompt-sync') ();
console.log("Tu nombre");
const nombre = prompt("Ingrese su nombre: ");
console.log("Hola ${nombre}");

console.log("Animal favorito");
const animal = prompt("Ingresa el nombre de su aanimal favorito: ");
onsole.log("Hola ${nombre}", "Su Animal favorito es ${animal}");

app.get("/", (req, res) => {

 return res.json(animales);
});

app.listen(port, () => {
 console.log("servidor de node escuchando en http://localhost:"+port);
});


