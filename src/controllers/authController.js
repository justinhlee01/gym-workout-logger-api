import * as authService from '../services/authService.js';

export async function signup(req, res) {
  try {
    const { email, password, role } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    if (!email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email format' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters' });
    }
    if (role && role !== 'USER' && role !== 'ADMIN') {
      return res.status(400).json({ error: 'Role must be USER or ADMIN' });
    }

    const result = await authService.signup(email, password, role);

    if (result.error === 'conflict') {
      return res.status(409).json({ error: result.message });
    }

    return res.status(201).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await authService.login(email, password);

    if (result.error === 'unauthorized') {
      return res.status(401).json({ error: result.message });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
