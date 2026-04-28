import { Router } from 'express';
import * as workoutController from '../controllers/workoutController.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /api/workouts:
 *   get:
 *     tags: [Workouts]
 *     summary: Get all workouts owned by the current user
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200: { description: List of workouts }
 *       401: { description: Unauthorized }
 */
router.get('/', workoutController.getAll);

/**
 * @openapi
 * /api/workouts:
 *   post:
 *     tags: [Workouts]
 *     summary: Create a new workout
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: Pull Day }
 *               description: { type: string, example: Back and biceps }
 *     responses:
 *       201: { description: Workout created }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 */
router.post('/', workoutController.create);

/**
 * @openapi
 * /api/workouts/{id}:
 *   get:
 *     tags: [Workouts]
 *     summary: Get a single workout by id
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Workout found }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.get('/:id', workoutController.getOne);

/**
 * @openapi
 * /api/workouts/{id}:
 *   put:
 *     tags: [Workouts]
 *     summary: Update a workout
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
 *               name: { type: string, example: Heavy Pull Day }
 *               description: { type: string, example: Updated }
 *     responses:
 *       200: { description: Workout updated }
 *       400: { description: Bad request }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.put('/:id', workoutController.update);

/**
 * @openapi
 * /api/workouts/{id}:
 *   delete:
 *     tags: [Workouts]
 *     summary: Delete a workout
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       204: { description: Workout deleted }
 *       400: { description: Invalid id }
 *       401: { description: Unauthorized }
 *       403: { description: Not the owner }
 *       404: { description: Not found }
 */
router.delete('/:id', workoutController.remove);

export default router;
