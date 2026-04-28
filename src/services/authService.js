import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/prisma.js';

export async function signup(email, password, role) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: 'conflict', message: 'Email already in use' };
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email: email,
      password: hashed,
      role: role || 'USER',
    },
  });

  return {
    id: user.id,
    email: user.email,
    role: user.role,
  };
}

export async function login(email, password) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { error: 'unauthorized', message: 'Invalid email or password' };
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return { error: 'unauthorized', message: 'Invalid email or password' };
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );

  return { accessToken: token };
}
