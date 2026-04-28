import { Router } from 'express';
import * as logController from '../controllers/logController.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /api/logs:
 *   get:
 *     tags: [Logs]
 *     summary: Get all logs from workouts the user owns
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: List of logs }
 *       401: { description: Unauthorized }
 */
router.get('/', logController.getAll);

/**
 * @openapi
 * /api/logs:
 *   post:
 *     tags: [Logs]
 *     summary: Create a new log
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [workoutId, exerciseId, sets, reps, weight]
 *             properties:
 *               workoutId: { type: integer, example: 1 }
 *               exerciseId: { type: integer, example: 1 }
 *               sets: { type: integer, example: 4 }
 *               reps: { type: integer, example: 8 }
 *               weight: { type: number, example: 185 }
 *     responses:
 *       201: { description: Log created }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner of the referenced workout }
 *       404: { description: Workout or exercise not found }
 */
router.post('/', logController.create);

/**
 * @openapi
 * /api/logs/{id}:
 *   get:
 *     tags: [Logs]
 *     summary: Get a single log by id
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Log found }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.get('/:id', logController.getOne);

/**
 * @openapi
 * /api/logs/{id}:
 *   put:
 *     tags: [Logs]
 *     summary: Update sets, reps, or weight of a log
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
 *               sets: { type: integer, example: 5 }
 *               reps: { type: integer, example: 10 }
 *               weight: { type: number, example: 195 }
 *     responses:
 *       200: { description: Log updated }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.put('/:id', logController.update);

/**
 * @openapi
 * /api/logs/{id}:
 *   delete:
 *     tags: [Logs]
 *     summary: Delete a log
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Log deleted }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.delete('/:id', logController.remove);

export default router;
