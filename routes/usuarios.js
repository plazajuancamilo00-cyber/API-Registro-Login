// Importar Express
const express = require("express");
const router = express.Router();

// Importar el módulo para trabajar con archivos
const fs = require("fs");

// Ruta del archivo donde se guardarán los usuarios
const archivo = "./datos/usuarios.json";

/*
==========================================
REGISTRO DE USUARIO
==========================================
*/
router.post("/registro", (req, res) => {

    // Obtener los datos enviados por el cliente
    const { usuario, password } = req.body;

    // Leer los usuarios almacenados
    const usuarios = JSON.parse(fs.readFileSync(archivo));

    // Verificar si el usuario ya existe
    const existe = usuarios.find(u => u.usuario === usuario);

    if (existe) {
        return res.status(400).json({
            mensaje: "El usuario ya existe."
        });
    }

    // Agregar el nuevo usuario
    usuarios.push({
        usuario,
        password
    });

    // Guardar los cambios
    fs.writeFileSync(
        archivo,
        JSON.stringify(usuarios, null, 4)
    );

    res.json({
        mensaje: "Usuario registrado correctamente."
    });

});


/*
==========================================
INICIO DE SESIÓN
==========================================
*/
router.post("/login", (req, res) => {

    // Obtener usuario y contraseña
    const { usuario, password } = req.body;

    // Leer usuarios registrados
    const usuarios = JSON.parse(fs.readFileSync(archivo));

    // Buscar coincidencia
    const encontrado = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    if (encontrado) {
        return res.json({
            mensaje: "Autenticación satisfactoria."
        });
    }

    res.status(401).json({
        mensaje: "Error en la autenticación."
    });

});

// Exportar las rutas
module.exports = router;