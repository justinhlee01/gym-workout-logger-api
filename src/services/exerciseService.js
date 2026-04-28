import prisma from '../config/prisma.js';

export async function getAllExercises() {
  return await prisma.exercise.findMany();
}

export async function getExerciseById(id) {
  const exercise = await prisma.exercise.findUnique({ where: { id } });
  if (!exercise) {
    return { error: 'notFound' };
  }
  return exercise;
}

export async function createExercise(name, muscleGroup) {
  return await prisma.exercise.create({
    data: {
      name: name,
      muscleGroup: muscleGroup,
    },
  });
}

export async function updateExercise(id, data) {
  const exercise = await prisma.exercise.findUnique({ where: { id } });
  if (!exercise) {
    return { error: 'notFound' };
  }

  return await prisma.exercise.update({
    where: { id },
    data: data,
  });
}

export async function deleteExercise(id) {
  const exercise = await prisma.exercise.findUnique({ where: { id } });
  if (!exercise) {
    return { error: 'notFound' };
  }

  await prisma.exercise.delete({ where: { id } });
  return { success: true };
}
