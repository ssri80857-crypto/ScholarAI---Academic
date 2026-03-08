
import express from 'express';
import { createServer as createViteServer } from 'vite';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { db } from './db';
import path from 'path';

const JWT_SECRET = process.env.JWT_SECRET || 'scholar-ai-secret-key-123';
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cookieParser());

  // Auth Middleware
  const authenticate = async (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string };
      req.user = decoded;
      next();
    } catch (e) {
      console.error('Auth Middleware Error:', e);
      res.status(401).json({ error: 'Unauthorized' });
    }
  };

  // Auth Routes
  app.post('/api/auth/signup', async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
      
      const users = await db.getUsers();
      if (users.find(u => u.email === email)) return res.status(400).json({ error: 'User already exists' });

      const passwordHash = await bcrypt.hash(password, 10);
      const newUser = { id: Math.random().toString(36).substr(2, 9), email, passwordHash };
      await db.addUser(newUser);

      const token = jwt.sign({ id: newUser.id, email: newUser.email }, JWT_SECRET);
      res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
      res.json({ user: { id: newUser.id, email: newUser.email } });
    } catch (e) {
      console.error('Signup Error:', e);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const users = await db.getUsers();
      const user = users.find(u => u.email === email);
      if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET);
      res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
      res.json({ user: { id: user.id, email: user.email } });
    } catch (e) {
      console.error('Login Error:', e);
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  app.get('/api/auth/me', async (req, res) => {
    const token = req.cookies.token;
    if (!token) return res.json({ user: null });
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      res.json({ user: decoded });
    } catch (e) {
      console.error('Auth Me Error:', e);
      res.json({ user: null });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ success: true });
  });

  // Items Routes
  app.get('/api/items', authenticate, async (req: any, res) => {
    try {
      const items = await db.getItems(req.user.id);
      res.json(items);
    } catch (e) {
      console.error('Get Items Error:', e);
      res.status(500).json({ error: 'Failed to fetch items' });
    }
  });

  app.post('/api/items', authenticate, async (req: any, res) => {
    try {
      const newItem = {
        ...req.body,
        id: Math.random().toString(36).substr(2, 9),
        userId: req.user.id,
        createdAt: Date.now(),
        isLocked: false
      };
      
      await db.addItem(newItem);
      
      res.json(newItem);
    } catch (e) {
      console.error('Add Item Error:', e);
      res.status(500).json({ error: 'Failed to add item' });
    }
  });

  app.delete('/api/items/:id', authenticate, async (req: any, res) => {
    try {
      await db.deleteItem(req.params.id, req.user.id);
      res.json({ success: true });
    } catch (e) {
      console.error('Delete Item Error:', e);
      res.status(500).json({ error: 'Failed to delete item' });
    }
  });

  app.patch('/api/items/:id', authenticate, async (req: any, res) => {
    try {
      await db.updateItem(req.params.id, req.user.id, req.body);
      res.json({ success: true });
    } catch (e) {
      console.error('Update Item Error:', e);
      res.status(500).json({ error: 'Failed to update item' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(process.cwd(), 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('API Routes initialized: /api/auth/signup, /api/auth/login, /api/auth/me');
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
