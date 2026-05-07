async function animal(event){
 if (event) event.preventDefault();
//Absorve el nombre del imput
 const imput = document.getElementById('nombre');
 const nombre = imput.value;

 if {nombre} return;

 try {
 //envio del nombre al servidor
 const response = await fetch("/", {
 method: "POST",
 headers: {
 "Content-Type": "application/json"
 },
 body: JSON, stringify {( nombre )}
 });//recibe la respuesta del servidor
 if (response.ok) {
 const data = await response.json();
 if (data.respuesta) {
 //Redireccion a la pagina de la pelicula
 window.location.href = "./pelicula?animal=${data.respuesta"};
 }
 } else {
 console.error("Error en la respuesta del servidor");

 }
 cath (error) {
 console.error("Error al enviar la solicitud:", error);
 }
 };