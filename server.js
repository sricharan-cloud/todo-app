const express = require('express');
const app = express();

app.use(express.json());

let todos = [];

app.get('/', (req, res) => {
  res.send('To-Do App is running');
});

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const todo = req.body;
  todos.push(todo);
  res.json({ message: 'Todo added', todo });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});