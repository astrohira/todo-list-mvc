class Task {
    constructor(id, description, status = 'pendente') {
        this.id = id;
        this.description = description;
        this.status = status;
    }

    // Método para converter para objeto simples
    toObject() {
        return {
            id: this.id,
            description: this.description,
            status: this.status
        };
    }
}

// Simulando um banco de dados em memória
let tasks = [];
let nextId = 1;

// Funções do "banco de dados"
const TaskModel = {
    // Criar nova tarefa
    create: (description) => {
        const task = new Task(nextId++, description);
        tasks.push(task);
        return task.toObject();
    },

    // Listar todas as tarefas
    getAll: () => {
        return tasks.map(task => task.toObject());
    },

    // Buscar tarefa por ID
    getById: (id) => {
        const task = tasks.find(t => t.id === parseInt(id));
        return task ? task.toObject() : null;
    },

    // Remover tarefa
    delete: (id) => {
        const index = tasks.findIndex(t => t.id === parseInt(id));
        if (index !== -1) {
            tasks.splice(index, 1);
            return true;
        }
        return false;
    },

    // Atualizar status da tarefa
    updateStatus: (id, status) => {
        const task = tasks.find(t => t.id === parseInt(id));
        if (task) {
            task.status = status;
            return task.toObject();
        }
        return null;
    }
};

module.exports = TaskModel;