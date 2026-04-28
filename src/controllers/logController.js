import * as logService from '../services/logService.js';

export async function getAll(req, res) {
  try {
    const logs = await logService.getAllLogs(req.user.id);
    return res.status(200).json(logs);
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

    const result = await logService.getLogById(id, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Log not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this log' });
    }

    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}

export async function create(req, res) {
  try {
    const { workoutId, exerciseId, sets, reps, weight } = req.body;

    // Validate required fields
    if (!workoutId || !exerciseId || sets === undefined || reps === undefined || weight === undefined) {
      return res.status(400).json({ error: 'workoutId, exerciseId, sets, reps, and weight are all required' });
    }
    if (typeof sets !== 'number' || sets <= 0) {
      return res.status(400).json({ error: 'sets must be a positive number' });
    }
    if (typeof reps !== 'number' || reps <= 0) {
      return res.status(400).json({ error: 'reps must be a positive number' });
    }
    if (typeof weight !== 'number' || weight < 0) {
      return res.status(400).json({ error: 'weight must be zero or greater' });
    }

    const result = await logService.createLog(workoutId, exerciseId, sets, reps, weight, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: result.message });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: result.message });
    }

    return res.status(201).json(result);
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

    const { sets, reps, weight } = req.body;
    if (sets === undefined && reps === undefined && weight === undefined) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    const updateData = {};
    if (sets !== undefined) updateData.sets = sets;
    if (reps !== undefined) updateData.reps = reps;
    if (weight !== undefined) updateData.weight = weight;

    const result = await logService.updateLog(id, updateData, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Log not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this log' });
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

    const result = await logService.deleteLog(id, req.user.id);

    if (result.error === 'notFound') {
      return res.status(404).json({ error: 'Log not found' });
    }
    if (result.error === 'forbidden') {
      return res.status(403).json({ error: 'You do not own this log' });
    }

    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}
