// IMPORTS
const express = require('express');
const app = express();

const cors = require('cors');
const mysql = require('mysql2');

// MIDDLEWARES
app.use(cors());
app.use(express.json()); // Para leer JSON del body

// CONEXIÓN A MYSQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123456789',
  database: 'todo'
});

connection.connect((err) => {
  if (err) {
    console.log('Error al conectar la base de datos', err);
  } else {
    console.log('Conexión exitosa a la base de datos');
  }
});

// RUTA RAÍZ
app.get('/tasks/:id', (req, res) => {
    const id = req.params.id;

    connection.query('SELECT * FROM tasks WHERE id = ?', [id], (err, results) => {
        if (err) {
            return res.status(500).send(err);
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }

        res.json(results[0]);
    });
});
// ==========================
// GET → OBTENER TAREAS
// ==========================
app.get('/tasks', (req, res) => {
  connection.query('SELECT * FROM tasks', (err, results) => {
    if (err) {
      return res.status(500).send(err);
    }
    res.json(results);
  });
});

// ==========================
// POST → CREAR TAREA
// ==========================
app.post('/tasks', (req, res) => {
  const { title, description, status } = req.body;

  const query = 'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)';

  connection.query(query, [title, description, status], (err, results) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.json({
      id: results.insertId,
      title,
      description,
      status
    });
  });
});

// ==========================
// DELETE → BORRAR TAREA
// ==========================
app.delete('/tasks/:id', (req, res) => {
  const id = req.params.id;

  connection.query('DELETE FROM tasks WHERE id = ?', [id], (err, results) => {
    if (err) {
      return res.status(500).send(err);
    }

    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'Tarea no encontrada' });
    }

    res.json({ message: 'Tarea borrada' });
  });
});

// ==========================
// PUT → ACTUALIZAR TAREA
// ==========================
app.put('/tasks/:id', (req, res) => {
  const id = req.params.id;
  const { title, description, status } = req.body;

  const query = 'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?';

  connection.query(query, [title, description, status, id], (err, results) => {
    if (err) {
      return res.status(500).send(err);
    }

    res.json({ message: 'Tarea actualizada' });
  });
});

// SERVIDOR
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});