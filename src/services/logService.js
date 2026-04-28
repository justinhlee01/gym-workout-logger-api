import prisma from '../config/prisma.js';

export async function getAllLogs(userId) {
  return await prisma.log.findMany({
    where: {
      workout: { userId: userId },
    },
  });
}

export async function getLogById(id, userId) {
  const log = await prisma.log.findUnique({
    where: { id },
    include: { workout: true },
  });

  if (!log) {
    return { error: 'notFound' };
  }
  if (log.workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  return {
    id: log.id,
    workoutId: log.workoutId,
    exerciseId: log.exerciseId,
    sets: log.sets,
    reps: log.reps,
    weight: log.weight,
    createdAt: log.createdAt,
  };
}

export async function createLog(workoutId, exerciseId, sets, reps, weight, userId) {
  const workout = await prisma.workout.findUnique({ where: { id: workoutId } });
  if (!workout) {
    return { error: 'notFound', message: 'Workout not found' };
  }
  if (workout.userId !== userId) {
    return { error: 'forbidden', message: 'You do not own this workout' };
  }

  const exercise = await prisma.exercise.findUnique({ where: { id: exerciseId } });
  if (!exercise) {
    return { error: 'notFound', message: 'Exercise not found' };
  }

  return await prisma.log.create({
    data: {
      workoutId: workoutId,
      exerciseId: exerciseId,
      sets: sets,
      reps: reps,
      weight: weight,
    },
  });
}

export async function updateLog(id, data, userId) {
  const log = await prisma.log.findUnique({
    where: { id },
    include: { workout: true },
  });

  if (!log) {
    return { error: 'notFound' };
  }
  if (log.workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  return await prisma.log.update({
    where: { id },
    data: data,
  });
}

export async function deleteLog(id, userId) {
  const log = await prisma.log.findUnique({
    where: { id },
    include: { workout: true },
  });

  if (!log) {
    return { error: 'notFound' };
  }
  if (log.workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  await prisma.log.delete({ where: { id } });
  return { success: true };
}
