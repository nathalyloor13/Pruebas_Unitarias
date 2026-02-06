// Nombre: Jennifer Nathaly Loor Mecias
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3080;

app.use(cors());
app.use(express.json());

// Ruta de bienvenida para probar en el navegador
app.get('/', (req, res) => {
    res.send('¡El servidor Node.js está funcionando correctamente!');
});

// Datos para el laboratorio (Parte A.2)
const productos = [
    { id: 1, nombre: 'Monitor 24"', precio: 150 },
    { id: 2, nombre: 'Teclado Mecánico', precio: 60 }
];

app.get('/api/productos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ mensaje: "Producto no encontrado" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});