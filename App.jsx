import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, TextField, MenuItem, Paper, Divider } from '@mui/material';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

const statuses = ['All', 'Pending', 'Completed'];

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (task) => {
    try {
      const newTask = await createTask(task);
      setTasks(prev => [...prev, newTask]);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      const updated = await updateTask(id, payload);
      setTasks(prev => prev.map(t => t._id === id ? updated : t));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const counts = tasks.reduce((acc, cur) => {
    acc.total++;
    acc[cur.status === 'Completed' ? 'completed' : 'pending']++;
    return acc;
  }, { total: 0, completed: 0, pending: 0 });

  return (
    <Container maxWidth="md" className="container">
      <div className="header">
        <Typography variant="h4">Task Manager</Typography>
        <Box display="flex" gap={2} alignItems="center">
          <TextField size="small" label="Search" value={search} onChange={e => setSearch(e.target.value)} />
          <TextField
            size="small"
            select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            label="Status"
          >
            {statuses.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
          </TextField>
        </Box>
      </div>

      <Paper sx={{ p: 2, mb: 2 }}>
        <TaskForm onCreate={handleCreate} />
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2">
          Total: {counts.total} • Completed: {counts.completed} • Pending: {counts.pending}
        </Typography>
      </Paper>

      <TaskList
        tasks={tasks}
        search={search}
        filterStatus={filterStatus}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default App;
