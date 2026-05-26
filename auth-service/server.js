const express = require('express');
const cors = require('cors');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3002;
const USERS_FILE = './users.json';
const SECRET = process.env.JWT_SECRET || 'sia_secret_key_2025';

app.use(cors());
app.use(express.json());

// Helper: read users
function readUsers() {
  const raw = fs.readFileSync(USERS_FILE, 'utf8');
  return JSON.parse(raw);
}

// Helper: write users
function writeUsers(data) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
}

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Auth Service is running!' });
});

// REGISTER
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).json({ error: 'All fields are required' });

    const data = readUsers();
    const existing = data.users.find((u) => u.email === email);
    if (existing)
      return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now(),
      username,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };
    data.users.push(newUser);
    writeUsers(data);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: newUser.id, username, email },
    });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// LOGIN
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'Email and password are required' });

    const data = readUsers();
    const user = data.users.find((u) => u.email === email);
    if (!user)
      return res.status(404).json({ error: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// VERIFY TOKEN
app.post('/api/auth/verify', (req, res) => {
  try {
    const { token } = req.body;
    if (!token)
      return res.status(400).json({ error: 'Token is required' });

    const decoded = jwt.verify(token, SECRET);
    res.json({ valid: true, user: decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: 'Invalid or expired token' });
  }
});

// GET all users (for testing)
app.get('/api/auth/users', (req, res) => {
  try {
    const data = readUsers();
    const safeUsers = data.users.map(({ password, ...rest }) => rest);
    res.json(safeUsers);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load users' });
  }
});

app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));