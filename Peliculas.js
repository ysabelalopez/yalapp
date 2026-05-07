const peliculas = [
    { titulo: "Acción Extrema", genero: "Acción", pais: "USA", año: 2023 },
    { titulo: "Drama Profundo", genero: "Drama", pais: "España", año: 2022 },
    { titulo: "Risas Locas", genero: "Comedia", pais: "México", año: 2024 },
    { titulo: "Agente USA", genero: "Acción", pais: "USA", año: 2021 }
];

function mostrarPeliculas(data) {
    const contenedor = document.getElementById("contenedorPeliculas");
    contenedor.innerHTML = "";
    
    data.forEach(p => {
        contenedor.innerHTML += `
            <div class="pelicula-card">
                <h3>${p.titulo}</h3>
                <p><strong>Género:</strong> ${p.genero}</p>
                <p><strong>País:</strong> ${p.pais}</p>
                <p><strong>Año:</strong> ${p.año}</p>
            </div>
        `;
    });
}

function filtrar() {
    const genero = document.getElementById("filtroGenero").value;
    const pais = document.getElementById("filtroPais").value;

    const filtradas = peliculas.filter(p => {
        return (genero === "todos" || p.genero === genero) &&
               (pais === "todos" || p.pais === pais);
    });

    mostrarPeliculas(filtradas);
}

// Event Listeners
document.getElementById("filtroGenero").addEventListener("change", filtrar);
document.getElementById("filtroPais").addEventListener("change", filtrar);

// Carga inicial
mostrarPeliculas(peliculas);