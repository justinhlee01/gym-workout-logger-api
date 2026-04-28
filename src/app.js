import express from 'express';
import swaggerUi from 'swagger-ui-express';

import authRoutes from './routes/authRoutes.js';
import workoutRoutes from './routes/workoutRoutes.js';
import exerciseRoutes from './routes/exerciseRoutes.js';
import logRoutes from './routes/logRoutes.js';
import { swaggerSpec } from './docs/swagger.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Gym Workout Logger API', docs: '/api/docs' });
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/logs', logRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

export default app;
