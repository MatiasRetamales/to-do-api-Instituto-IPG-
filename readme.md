To-Do API con Node.js y Express
1️⃣ Descripción del proyecto

To-Do API con Node.js y Express que permite gestionar tareas mediante operaciones CRUD (Crear, Leer, Actualizar, Eliminar).
Cada tarea tiene los campos: id, titulo, descripcion y completada (true/false).

2️⃣ Instalación
# Clonar el repositorio
git clone https://github.com/MatiasRetamales/to-do-api-Instituto-IPG-.git

# Entrar a la carpeta del proyecto
cd to-do-api-Instituto-IPG-

# Instalar dependencias
npm install

# Ejecutar el servidor
node index.js


El servidor por defecto se ejecuta en: http://localhost:3000

3️⃣ Rutas y uso
GET → Listar todas las tareas

Ruta: /tasks

Método: GET

Ejemplo curl:

curl http://localhost:3000/tasks


Respuesta esperada:

[
  {"id":1,"titulo":"Comprar pan","descripcion":"Ir a la panadería y comprar pan integral","completada":false},
  {"id":2,"titulo":"Estudiar Node.js","descripcion":"Repasar rutas y middleware","completada":false}
]

GET → Obtener una tarea por ID

Ruta: /tasks/:id (ej. /tasks/1)

Método: GET

Ejemplo curl:

curl http://localhost:3000/tasks/1


Respuesta esperada:

{"id":1,"titulo":"Comprar pan","descripcion":"Ir a la panadería y comprar pan integral","completada":false}

POST → Crear una nueva tarea

Ruta: /tasks

Método: POST

Cuerpo JSON obligatorio:

{
  "titulo": "Hacer ejercicio",
  "descripcion": "Entrenar 30 minutos",
  "completada": false
}


Ejemplo curl:

curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d '{"titulo":"Hacer ejercicio","descripcion":"Entrenar 30 minutos","completada":false}'


Respuesta esperada:

{
  "mensaje": "Tarea creada correctamente",
  "tarea": {"id":3,"titulo":"Hacer ejercicio","descripcion":"Entrenar 30 minutos","completada":false}
}

PUT → Actualizar una tarea

Ruta: /tasks/:id (ej. /tasks/1)

Método: PUT

Cuerpo JSON opcional (puedes actualizar uno o varios campos):

{
  "completada": true
}


Ejemplo curl:

curl -X PUT http://localhost:3000/tasks/1 \
-H "Content-Type: application/json" \
-d '{"completada":true}'


Respuesta esperada:

{
  "mensaje": "Tarea actualizada correctamente",
  "tarea": {"id":1,"titulo":"Comprar pan","descripcion":"Ir a la panadería y comprar pan integral","completada":true}
}

DELETE → Eliminar una tarea

Ruta: /tasks/:id (ej. /tasks/1)

Método: DELETE

Ejemplo curl:

curl -X DELETE http://localhost:3000/tasks/1


Respuesta esperada:

{
  "mensaje": "Tarea eliminada correctamente",
  "tarea": {"id":1,"titulo":"Comprar pan","descripcion":"Ir a la panadería y comprar pan integral","complet