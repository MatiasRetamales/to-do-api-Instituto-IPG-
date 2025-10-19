// routes.js
const express = require('express');
const router = express.Router();
let tasks = require('./data');

// GET → Listar todas las tareas
router.get('/', (req, res) => {
  res.json(tasks);
});

// GET → Obtener tarea por ID
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = tasks.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  res.json(tarea);
});

// POST → Crear una nueva tarea
router.post('/', (req, res) => {
  const { titulo, descripcion, completada } = req.body;

  // Validación básica
  if (!titulo || !descripcion || typeof completada !== 'boolean') {
    return res.status(400).json({
      mensaje: "Campos inválidos. 'titulo' y 'descripcion' son obligatorios, 'completada' debe ser boolean."
    });
  }

  const nuevaTarea = {
    id: tasks.length + 1,
    titulo,
    descripcion,
    completada
  };

  tasks.push(nuevaTarea);
  res.status(201).json({
    mensaje: "Tarea creada correctamente",
    tarea: nuevaTarea
  });
});

// PUT → Actualizar una tarea existente
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { titulo, descripcion, completada } = req.body;

  const tarea = tasks.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  // Validar campos si vienen en la petición
  if (titulo !== undefined) tarea.titulo = titulo;
  if (descripcion !== undefined) tarea.descripcion = descripcion;
  if (completada !== undefined) {
    if (typeof completada !== 'boolean') {
      return res.status(400).json({
        mensaje: "'completada' debe ser un valor booleano"
      });
    }
    tarea.completada = completada;
  }

  res.status(200).json({
    mensaje: "Tarea actualizada correctamente",
    tarea
  });
});

// DELETE → Eliminar una tarea
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  const tareaEliminada = tasks.splice(index, 1);
  res.status(200).json({
    mensaje: "Tarea eliminada correctamente",
    tarea: tareaEliminada[0]
  });
});

module.exports = router;
