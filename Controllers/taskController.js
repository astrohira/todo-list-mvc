const TaskModel = require('../models/Task');

const taskController = {
    // Listar todas as tarefas
    listTasks: (req, res) => {
        try {
            const tasks = TaskModel.getAll();
            res.json(tasks);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao listar tarefas' });
        }
    },

    // Adicionar nova tarefa
    addTask: (req, res) => {
        try {
            const { description } = req.body;
            
            if (!description || description.trim() === '') {
                return res.status(400).json({ error: 'Descrição da tarefa é obrigatória' });
            }

            const newTask = TaskModel.create(description.trim());
            res.status(201).json(newTask);
        } catch (error) {
            res.status(500).json({ error: 'Erro ao criar tarefa' });
        }
    },

    // Remover tarefa
    removeTask: (req, res) => {
        try {
            const { id } = req.params;
            
            if (!id) {
                return res.status(400).json({ error: 'ID da tarefa é obrigatório' });
            }

            const success = TaskModel.delete(id);
            
            if (success) {
                res.json({ message: 'Tarefa removida com sucesso' });
            } else {
                res.status(404).json({ error: 'Tarefa não encontrada' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Erro ao remover tarefa' });
        }
    },

    // Atualizar status da tarefa
    updateTaskStatus: (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;
            
            if (!id || !status) {
                return res.status(400).json({ error: 'ID e status são obrigatórios' });
            }

            const validStatus = ['pendente', 'concluída'];
            if (!validStatus.includes(status)) {
                return res.status(400).json({ error: 'Status inválido' });
            }

            const updatedTask = TaskModel.updateStatus(id, status);
            
            if (updatedTask) {
                res.json(updatedTask);
            } else {
                res.status(404).json({ error: 'Tarefa não encontrada' });
            }
        } catch (error) {
            res.status(500).json({ error: 'Erro ao atualizar tarefa' });
        }
    }
};

module.exports = taskController;