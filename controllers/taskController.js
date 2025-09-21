const taskRepository = require('../models/TaskRepository');

class TaskController {
  // GET /api/tasks
  async getAllTasks(req, res) {
    try {
      const { completed, priority, search } = req.query;
      
      const filters = {};
      
      if (completed !== undefined) {
        filters.completed = completed === 'true';
      }
      
      if (priority) filters.priority = priority;
      if (search) filters.search = search;

      const tasks = taskRepository.findAll(filters);
      
      res.json({
        success: true,
        data: tasks,
        total: tasks.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar tarefas',
        message: error.message
      });
    }
  }

  // GET /api/tasks/:id
  async getTaskById(req, res) {
    try {
      const { id } = req.params;
      
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID deve ser um número válido'
        });
      }

      const task = taskRepository.findById(id);
      
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Tarefa não encontrada'
        });
      }

      res.json({
        success: true,
        data: task
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao buscar tarefa',
        message: error.message
      });
    }
  }

  // POST /api/tasks
  async createTask(req, res) {
    try {
      const task = taskRepository.create(req.body);
      
      res.status(201).json({
        success: true,
        message: 'Tarefa criada com sucesso',
        data: task
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: 'Erro ao criar tarefa',
        message: error.message
      });
    }
  }

  // PUT /api/tasks/:id
  async updateTask(req, res) {
    try {
      const { id } = req.params;
      
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID deve ser um número válido'
        });
      }

      const task = taskRepository.update(id, req.body);
      
      if (!task) {
        return res.status(404).json({
          success: false,
          error: 'Tarefa não encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Tarefa atualizada com sucesso',
        data: task
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: 'Erro ao atualizar tarefa',
        message: error.message
      });
    }
  }

  // DELETE /api/tasks/:id
  async deleteTask(req, res) {
    try {
      const { id } = req.params;
      
      if (isNaN(id)) {
        return res.status(400).json({
          success: false,
          error: 'ID deve ser um número válido'
        });
      }

      const deleted = taskRepository.delete(id);
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: 'Tarefa não encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Tarefa deletada com sucesso'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao deletar tarefa',
        message: error.message
      });
    }
  }

  // GET /api/tasks/stats
  async getStats(req, res) {
    try {
      const stats = taskRepository.getStats();
      
      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Erro ao obter estatísticas',
        message: error.message
      });
    }
  }
}

module.exports = new TaskController();