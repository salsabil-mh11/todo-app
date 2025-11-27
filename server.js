const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/todoApp')
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.log('Erreur MongoDB:', err));

// Routes

// Récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.send(tasks);
});

// Ajouter une tâche
app.post('/tasks', async (req, res) => {
  const task = new Task({ title: req.body.title });
  await task.save();
  res.send(task);
});

// Marquer une tâche comme terminée / non terminée
app.put('/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).send({ message: 'Tâche non trouvée' });
    task.completed = !task.completed;
    await task.save();
    res.send(task);
  } catch (err) {
    res.status(500).send({ message: 'Erreur serveur', error: err });
  }
});

// Supprimer une tâche
app.delete('/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.send({ message: 'Tâche supprimée' });
  } catch (err) {
    res.status(500).send({ message: 'Erreur serveur', error: err });
  }
});

// Lancer le serveur
app.listen(5002, () => {
  console.log('Serveur backend en cours sur le port 5002');
});
