// index.js
const express = require('express');
const app = express();
const routes = require('./routes');

// Middleware para procesar JSON
app.use(express.json());

// Ruta raíz
app.get('/', (req, res) => {
  res.send('Bienvenido a la To-Do API. Usa /tasks para ver las tareas.');
});

// Usar rutas de /tasks
app.use('/tasks', routes);

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
