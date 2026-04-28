import { Router } from 'express';
import * as exerciseController from '../controllers/exerciseController.js';
import { authenticate } from '../middleware/authenticate.js';
import { requireAdmin } from '../middleware/requireAdmin.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /api/exercises:
 *   get:
 *     tags: [Exercises]
 *     summary: Get all exercises
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: List of exercises }
 *       401: { description: Unauthorized }
 */
router.get('/', exerciseController.getAll);

/**
 * @openapi
 * /api/exercises:
 *   post:
 *     tags: [Exercises]
 *     summary: Create a new exercise (admin only)
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, muscleGroup]
 *             properties:
 *               name: { type: string, example: Overhead Press }
 *               muscleGroup: { type: string, example: Shoulders }
 *     responses:
 *       201: { description: Exercise created }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 *       403: { description: Admin access required }
 */
router.post('/', requireAdmin, exerciseController.create);

/**
 * @openapi
 * /api/exercises/{id}:
 *   get:
 *     tags: [Exercises]
 *     summary: Get a single exercise by id
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Exercise found }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       404: { description: Not found }
 */
router.get('/:id', exerciseController.getOne);

/**
 * @openapi
 * /api/exercises/{id}:
 *   put:
 *     tags: [Exercises]
 *     summary: Update an exercise (admin only)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: Incline Bench Press }
 *               muscleGroup: { type: string, example: Chest }
 *     responses:
 *       200: { description: Exercise updated }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 *       403: { description: Admin access required }
 *       404: { description: Not found }
 */
router.put('/:id', requireAdmin, exerciseController.update);

/**
 * @openapi
 * /api/exercises/{id}:
 *   delete:
 *     tags: [Exercises]
 *     summary: Delete an exercise (admin only)
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Exercise deleted }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       403: { description: Admin access required }
 *       404: { description: Not found }
 */
router.delete('/:id', requireAdmin, exerciseController.remove);

export default router;
