import express from "express";
import router from "@/rutas";
import path from "path";
import http from "http";
import querystring from "querystring";
import fs from "fs";
  // Leer archivo y enviarlo
fs.readFile('index.html', (err, data) => {
        if (err) throw err;
        res.end(data);
    });


const app = express ();
//Middleware entrantes = express y el json =objeto.
app.use(express.json());
//  Middleware entrantes  = express y archivos estaticos = archivos que se pueden acceder desde el assets.
app.use(express.static(path.join(path.dirname(import.meta.filename), "assets")));
//accesr a rutas
app.use(router());

export default app;


const express =require("express");
const app =express();

const port = 3127;

// 1. Importar el módulo readline
const readline = require('readline');

// 2. Crear la interfaz para la entrada y salida de datos
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 3. Hacer la pregunta
rl.question('¿Cómo se llama tu animal favorito? ', (nombre) => {
  // 4. Devolver la respuesta
console.log(`Hola tu animal favorito, ${nombre}! es interesante.`);
  
  // 5. Cerrar la interfaz
  rl.close();
});





