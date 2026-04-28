import * as exerciseService from '../services/exerciseService.js';

export async function getAll(req, res) {
  try {
    const exercises = await exerciseService.getAllExercises();
    return res.status(200).json(exercises);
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

    const result = await exerciseService.getExerciseById(id);
    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Exercise not found' });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function create(req, res) {
  try {
    const { name, muscleGroup } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Name is required' });
    }
    if (!muscleGroup || muscleGroup.trim() === '') {
      return res.status(400).json({ error: 'Muscle group is required' });
    }

    const exercise = await exerciseService.createExercise(name, muscleGroup);
    return res.status(201).json(exercise);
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

    const { name, muscleGroup } = req.body;
    if (name === undefined && muscleGroup === undefined) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (muscleGroup !== undefined) updateData.muscleGroup = muscleGroup;

    const result = await exerciseService.updateExercise(id, updateData);
    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Exercise not found' });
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

    const result = await exerciseService.deleteExercise(id);
    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Exercise not found' });
    }

    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
