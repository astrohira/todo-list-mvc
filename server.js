const express = require('express');
const path = require('path');
const taskController = require('./Controllers/taskController.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));
app.use(express.static('views'));

// Rotas da API
app.get('/api/tasks', taskController.listTasks);
app.post('/api/tasks', taskController.addTask);
app.delete('/api/tasks/:id', taskController.removeTask);
app.put('/api/tasks/:id/status', taskController.updateTaskStatus);

// Rota para a página principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Rota para página não encontrada
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint não encontrado' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor rodando na porta ${PORT}`);
    console.log(` Acesse: http://localhost:${PORT}`);
});