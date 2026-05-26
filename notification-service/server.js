const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// Email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your_gmail@gmail.com',
    pass: process.env.EMAIL_PASS || 'your_app_password',
  },
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Notification Service is running!' });
});

// Send task created notification
app.post('/api/notify/task-created', async (req, res) => {
  try {
    const { email, taskTitle, category } = req.body;
    if (!email || !taskTitle)
      return res.status(400).json({ error: 'Email and taskTitle are required' });

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'your_gmail@gmail.com',
      to: email,
      subject: '✅ New Task Created - Task Manager',
      html: `
        <h2>New Task Created!</h2>
        <p><b>Task:</b> ${taskTitle}</p>
        <p><b>Category:</b> ${category || 'Personal'}</p>
        <p><b>Created At:</b> ${new Date().toISOString()}</p>
        <br/>
        <p>Keep up the great work!</p>
      `,
    });

    res.json({ message: 'Notification sent successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send notification', details: err.message });
  }
});

// Send task completed notification
app.post('/api/notify/task-completed', async (req, res) => {
  try {
    const { email, taskTitle } = req.body;
    if (!email || !taskTitle)
      return res.status(400).json({ error: 'Email and taskTitle are required' });

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'your_gmail@gmail.com',
      to: email,
      subject: '🎉 Task Completed - Task Manager',
      html: `
        <h2>Task Completed!</h2>
        <p><b>Task:</b> ${taskTitle}</p>
        <p><b>Completed At:</b> ${new Date().toISOString()}</p>
        <br/>
        <p>Great job finishing your task!</p>
      `,
    });

    res.json({ message: 'Completion notification sent successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send notification', details: err.message });
  }
});

// Send reminder notification
app.post('/api/notify/reminder', async (req, res) => {
  try {
    const { email, taskTitle, dueDate } = req.body;
    if (!email || !taskTitle)
      return res.status(400).json({ error: 'Email and taskTitle are required' });

    await transporter.sendMail({
      from: process.env.EMAIL_USER || 'your_gmail@gmail.com',
      to: email,
      subject: '⏰ Task Reminder - Task Manager',
      html: `
        <h2>Task Reminder!</h2>
        <p><b>Task:</b> ${taskTitle}</p>
        <p><b>Due Date:</b> ${dueDate || 'Not set'}</p>
        <br/>
        <p>Don't forget to complete your task!</p>
      `,
    });

    res.json({ message: 'Reminder sent successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send reminder', details: err.message });
  }
});

app.listen(PORT, () => console.log(`Notification Service running on port ${PORT}`));