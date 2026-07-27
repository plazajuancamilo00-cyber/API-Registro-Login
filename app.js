// Importar la librería Express
const express = require("express");

// Importar las rutas de usuarios
const rutasUsuarios = require("./routes/usuarios");

// Crear la aplicación
const app = express();

// Puerto donde se ejecutará la API
const PORT = 3000;

// Permitir recibir datos en formato JSON
app.use(express.json());

// Usar las rutas de usuarios
app.use("/", rutasUsuarios);

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});