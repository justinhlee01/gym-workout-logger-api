import { Router } from 'express';
import * as authController from '../controllers/authController.js';

const router = Router();

/**
 * @openapi
 * /api/auth/signup:
 *   post:
 *     tags: [Auth]
 *     summary: Create a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: newuser@example.com }
 *               password: { type: string, example: Password123! }
 *               role: { type: string, enum: [USER, ADMIN], example: USER }
 *     responses:
 *       201: { description: User created }
 *       400: { description: Bad request }
 *       409: { description: Email already in use }
 */
router.post('/signup', authController.signup);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Log in and get a JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email: { type: string, example: owner@example.com }
 *               password: { type: string, example: Password123! }
 *     responses:
 *       200: { description: Login successful, returns accessToken }
 *       400: { description: Missing email or password }
 *       401: { description: Invalid email or password }
 */
router.post('/login', authController.login);

export default router;
