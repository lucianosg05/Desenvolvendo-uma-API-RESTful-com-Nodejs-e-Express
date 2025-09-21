const express = require('express');
const taskController = require('../controllers/taskController');

const router = express.Router();

// Middleware de validação para criação/atualização
const validateTaskData = (req, res, next) => {
  const { title, priority, completed } = req.body;
  
  // Validações básicas
  if (req.method === 'POST' && (!title || title.trim().length === 0)) {
    return res.status(400).json({
      success: false,
      error: 'Título é obrigatório'
    });
  }
  
  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({
      success: false,
      error: 'Prioridade deve ser: low, medium ou high'
    });
  }
  
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({
      success: false,
      error: 'Campo completed deve ser true ou false'
    });
  }
  
  next();
};

// Rotas
router.get('/stats', taskController.getStats);
router.get('/', taskController.getAllTasks);
router.get('/:id', taskController.getTaskById);
router.post('/', validateTaskData, taskController.createTask);
router.put('/:id', validateTaskData, taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;