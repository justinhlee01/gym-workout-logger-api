import * as workoutService from '../services/workoutService.js';

export async function getAll(req, res) {
  try {
    const workouts = await workoutService.getAllWorkouts(req.user.id);
    return res.status(200).json(workouts);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function getOne(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: 'Id must be a positive integer' });
    }

    const result = await workoutService.getWorkoutById(id, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Workout not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this workout' });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function create(req, res) {
  try {
    const { name, description } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Name is required' });
    }

    const workout = await workoutService.createWorkout(name, description, req.user.id);
    return res.status(201).json(workout);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function update(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: 'Id must be a positive integer' });
    }

    const { name, description } = req.body;
    if (name === undefined && description === undefined) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;

    const result = await workoutService.updateWorkout(id, updateData, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Workout not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this workout' });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function remove(req, res) {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: 'Id must be a positive integer' });
    }

    const result = await workoutService.deleteWorkout(id, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Workout not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this workout' });
    }

    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
