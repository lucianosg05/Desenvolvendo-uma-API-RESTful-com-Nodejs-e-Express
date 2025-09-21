class Task {
  constructor(id, title, description, completed = false, priority = 'medium', createdAt = new Date()) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.priority = priority; // low, medium, high
    this.createdAt = createdAt;
    this.updatedAt = new Date();
  }

  // Método para validar dados da tarefa
  static validate(taskData) {
    const errors = [];

    if (!taskData.title || taskData.title.trim().length === 0) {
      errors.push('Título é obrigatório');
    }

    if (taskData.title && taskData.title.length > 100) {
      errors.push('Título deve ter no máximo 100 caracteres');
    }

    if (taskData.description && taskData.description.length > 500) {
      errors.push('Descrição deve ter no máximo 500 caracteres');
    }

    if (taskData.priority && !['low', 'medium', 'high'].includes(taskData.priority)) {
      errors.push('Prioridade deve ser: low, medium ou high');
    }

    if (taskData.completed !== undefined && typeof taskData.completed !== 'boolean') {
      errors.push('Completed deve ser um valor booleano');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Método para converter para objeto simples
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      completed: this.completed,
      priority: this.priority,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = Task;