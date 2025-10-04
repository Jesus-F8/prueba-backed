const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Servir archivos estáticos

// Base de datos de usuarios (simulada)
let usuarios = [
    {
        id: 1,
        nombre: "Juan Pérez",
        email: "juan@email.com",
        edad: 25,
        ciudad: "Madrid"
    },
    {
        id: 2,
        nombre: "María García",
        email: "maria@email.com",
        edad: 30,
        ciudad: "Barcelona"
    },
    {
        id: 3,
        nombre: "Carlos López",
        email: "carlos@email.com",
        edad: 28,
        ciudad: "Valencia"
    },
    {
        id: 4,
        nombre: "Ana Martínez",
        email: "ana@email.com",
        edad: 32,
        ciudad: "Sevilla"
    },
    {
        id: 5,
        nombre: "Pedro Rodríguez",
        email: "pedro@email.com",
        edad: 27,
        ciudad: "Bilbao"
    }
];

// Rutas de la API

// Obtener todos los usuarios
app.get('/api/usuarios', (req, res) => {
    res.json({
        success: true,
        data: usuarios,
        total: usuarios.length
    });
});

// Obtener un usuario por ID
app.get('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuario = usuarios.find(u => u.id === id);

    if (usuario) {
        res.json({
            success: true,
            data: usuario
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }
});

// Crear nuevo usuario
app.post('/api/usuarios', (req, res) => {
    const { nombre, email, edad, ciudad } = req.body;

    if (!nombre || !email || !edad || !ciudad) {
        return res.status(400).json({
            success: false,
            message: 'Faltan campos requeridos'
        });
    }

    const nuevoUsuario = {
        id: usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1,
        nombre,
        email,
        edad: parseInt(edad),
        ciudad
    };

    usuarios.push(nuevoUsuario);

    res.status(201).json({
        success: true,
        data: nuevoUsuario,
        message: 'Usuario creado exitosamente'
    });
});

// Actualizar usuario
app.put('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(u => u.id === id);

    if (usuarioIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }

    const { nombre, email, edad, ciudad } = req.body;
    usuarios[usuarioIndex] = {
        ...usuarios[usuarioIndex],
        ...(nombre && { nombre }),
        ...(email && { email }),
        ...(edad && { edad: parseInt(edad) }),
        ...(ciudad && { ciudad })
    };

    res.json({
        success: true,
        data: usuarios[usuarioIndex],
        message: 'Usuario actualizado exitosamente'
    });
});

// Eliminar usuario
app.delete('/api/usuarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const usuarioIndex = usuarios.findIndex(u => u.id === id);

    if (usuarioIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Usuario no encontrado'
        });
    }

    const usuarioEliminado = usuarios.splice(usuarioIndex, 1)[0];

    res.json({
        success: true,
        data: usuarioEliminado,
        message: 'Usuario eliminado exitosamente'
    });
});

// Ruta principal - servir el frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/index.html'));
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 API de usuarios disponible en http://localhost:${PORT}/api/usuarios`);
    console.log(`🌐 Frontend disponible en http://localhost:${PORT}`);
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).json({
        success: false,
        error: 'Error interno del servidor'
    });
});