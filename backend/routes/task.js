const express = require('express');
const { Task } = require('../models');
const router = express.Router();
const auth = require('../middleware/auth');

// Criar tarefa
router.post('/', async (req, res) => {
  try {
    const { title, description, status, userId } = req.body;
    const task = await Task.create({ title, description, status, userId });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar tarefas
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.findAll();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Atualizar tarefa
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Tarefa não encontrada' });

    task.title = title;
    task.description = description;
    task.status = status;
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Deletar tarefa
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Tarefa não encontrada' });

    await task.destroy();
    res.json({ msg: 'Tarefa deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Criar tarefa (apenas usuário logado)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, status } = req.body;
    const task = await Task.create({ 
      title, 
      description, 
      status, 
      userId: req.user.id // pega do token
    });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Listar tarefas do usuário logado
router.get('/', auth, async (req, res) => {
  try {
    const tasks = await Task.findAll({ where: { userId: req.user.id } });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
