import prisma from '../config/prisma.js';

export async function getAllWorkouts(userId) {
  return await prisma.workout.findMany({
    where: { userId: userId },
  });
}

export async function getWorkoutById(id, userId) {
  const workout = await prisma.workout.findUnique({ where: { id } });

  if (!workout) {
    return { error: 'notFound' };
  }
  if (workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  return workout;
}

export async function createWorkout(name, description, userId) {
  return await prisma.workout.create({
    data: {
      name: name,
      description: description || null,
      userId: userId,
    },
  });
}

export async function updateWorkout(id, data, userId) {
  const workout = await prisma.workout.findUnique({ where: { id } });

  if (!workout) {
    return { error: 'notFound' };
  }
  if (workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  return await prisma.workout.update({
    where: { id },
    data: data,
  });
}

export async function deleteWorkout(id, userId) {
  const workout = await prisma.workout.findUnique({ where: { id } });

  if (!workout) {
    return { error: 'notFound' };
  }
  if (workout.userId !== userId) {
    return { error: 'forbidden' };
  }

  await prisma.workout.delete({ where: { id } });
  return { success: true };
}
