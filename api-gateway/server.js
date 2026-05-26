const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Service URLs
const TASK_SERVICE = process.env.TASK_SERVICE_URL || 'http://localhost:3001';
const AUTH_SERVICE = process.env.AUTH_SERVICE_URL || 'http://localhost:3002';
const NOTIFICATION_SERVICE = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3003';

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'API Gateway is running!',
    services: {
      taskService: TASK_SERVICE,
      authService: AUTH_SERVICE,
      notificationService: NOTIFICATION_SERVICE,
    },
  });
});

// ── AUTH ROUTES ──────────────────────────────────────────────
app.post('/api/auth/register', async (req, res) => {
  try {
    const response = await axios.post(`${AUTH_SERVICE}/api/auth/register`, req.body);
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Auth service error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const response = await axios.post(`${AUTH_SERVICE}/api/auth/login`, req.body);
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Auth service error' });
  }
});

app.post('/api/auth/verify', async (req, res) => {
  try {
    const response = await axios.post(`${AUTH_SERVICE}/api/auth/verify`, req.body);
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Auth service error' });
  }
});

app.get('/api/auth/users', async (req, res) => {
  try {
    const response = await axios.get(`${AUTH_SERVICE}/api/auth/users`);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Auth service error' });
  }
});

// ── TASK ROUTES ──────────────────────────────────────────────
app.get('/api/tasks', async (req, res) => {
  try {
    const response = await axios.get(`${TASK_SERVICE}/api/tasks`);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const response = await axios.get(`${TASK_SERVICE}/api/categories`);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const response = await axios.post(`${TASK_SERVICE}/api/tasks`, req.body);
    res.status(response.status).json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

app.patch('/api/tasks/:id/toggle', async (req, res) => {
  try {
    const response = await axios.patch(`${TASK_SERVICE}/api/tasks/${req.params.id}/toggle`);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const response = await axios.patch(`${TASK_SERVICE}/api/tasks/${req.params.id}`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const response = await axios.delete(`${TASK_SERVICE}/api/tasks/${req.params.id}`);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Task service error' });
  }
});

// ── NOTIFICATION ROUTES ──────────────────────────────────────
app.post('/api/notify/task-created', async (req, res) => {
  try {
    const response = await axios.post(`${NOTIFICATION_SERVICE}/api/notify/task-created`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Notification service error' });
  }
});

app.post('/api/notify/task-completed', async (req, res) => {
  try {
    const response = await axios.post(`${NOTIFICATION_SERVICE}/api/notify/task-completed`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Notification service error' });
  }
});

app.post('/api/notify/reminder', async (req, res) => {
  try {
    const response = await axios.post(`${NOTIFICATION_SERVICE}/api/notify/reminder`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json(err.response?.data || { error: 'Notification service error' });
  }
});

app.listen(PORT, () => console.log(`API Gateway running on port ${PORT}`));