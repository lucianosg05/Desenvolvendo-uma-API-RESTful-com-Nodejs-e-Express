const Task = require('./Task');

class TaskRepository {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
    this.initializeWithSampleData();
  }

  // Inicializar com dados de exemplo
  initializeWithSampleData() {
    const sampleTasks = [
      {
        title: 'Estudar Node.js',
        description: 'Aprender conceitos básicos do Node.js e Express',
        priority: 'high'
      },
      {
        title: 'Fazer compras',
        description: 'Comprar ingredientes para o almoço',
        priority: 'medium',
        completed: false
      },
      {
        title: 'Exercitar-se',
        description: 'Fazer 30 minutos de caminhada',
        priority: 'low',
        completed: true
      }
    ];

    sampleTasks.forEach(taskData => {
      const task = new Task(
        this.nextId++,
        taskData.title,
        taskData.description,
        taskData.completed || false,
        taskData.priority
      );
      this.tasks.push(task);
    });
  }

  // Buscar todas as tarefas
  findAll(filters = {}) {
    let result = [...this.tasks];

    if (filters.completed !== undefined) {
      result = result.filter(task => task.completed === filters.completed);
    }

    if (filters.priority) {
      result = result.filter(task => task.priority === filters.priority);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      result = result.filter(task => 
        task.title.toLowerCase().includes(searchTerm) ||
        task.description.toLowerCase().includes(searchTerm)
      );
    }

    return result.map(task => task.toJSON());
  }

  // Buscar tarefa por ID
  findById(id) {
    const task = this.tasks.find(task => task.id === parseInt(id));
    return task ? task.toJSON() : null;
  }

  // Criar nova tarefa
  create(taskData) {
    const validation = Task.validate(taskData);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    const task = new Task(
      this.nextId++,
      taskData.title.trim(),
      taskData.description || '',
      taskData.completed || false,
      taskData.priority || 'medium'
    );

    this.tasks.push(task);
    return task.toJSON();
  }

  // Atualizar tarefa
  update(id, taskData) {
    const taskIndex = this.tasks.findIndex(task => task.id === parseInt(id));
    
    if (taskIndex === -1) {
      return null;
    }

    const dataToValidate = { ...taskData };
    if (!dataToValidate.title) {
      dataToValidate.title = this.tasks[taskIndex].title;
    }

    const validation = Task.validate(dataToValidate);
    if (!validation.isValid) {
      throw new Error(validation.errors.join(', '));
    }

    const existingTask = this.tasks[taskIndex];
    
    if (taskData.title !== undefined) existingTask.title = taskData.title.trim();
    if (taskData.description !== undefined) existingTask.description = taskData.description;
    if (taskData.completed !== undefined) existingTask.completed = taskData.completed;
    if (taskData.priority !== undefined) existingTask.priority = taskData.priority;
    existingTask.updatedAt = new Date();

    return existingTask.toJSON();
  }

  // Deletar tarefa
  delete(id) {
    const taskIndex = this.tasks.findIndex(task => task.id === parseInt(id));
    
    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  // Obter estatísticas
  getStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(task => task.completed).length;
    const pending = total - completed;

    return {
      total,
      completed,
      pending,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }
}

const taskRepository = new TaskRepository();
module.exports = taskRepository;