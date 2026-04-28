import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  await prisma.log.deleteMany();
  await prisma.workout.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.user.deleteMany();

  const password = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.create({
    data: { email: 'admin@example.com', password: password, role: 'ADMIN' },
  });

  const owner = await prisma.user.create({
    data: { email: 'owner@example.com', password: password, role: 'USER' },
  });

  const notOwner = await prisma.user.create({
    data: { email: 'not-owner@example.com', password: password, role: 'USER' },
  });

  const benchPress = await prisma.exercise.create({
    data: { name: 'Bench Press', muscleGroup: 'Chest' },
  });
  const squat = await prisma.exercise.create({
    data: { name: 'Squat', muscleGroup: 'Legs' },
  });
  const deadlift = await prisma.exercise.create({
    data: { name: 'Deadlift', muscleGroup: 'Back' },
  });

  const ownerWorkout = await prisma.workout.create({
    data: {
      userId: owner.id,
      name: 'Push Day',
      description: 'Chest and triceps focused session',
    },
  });

  const notOwnerWorkout = await prisma.workout.create({
    data: {
      userId: notOwner.id,
      name: 'Leg Day',
      description: 'Lower body session',
    },
  });

  await prisma.log.create({
    data: {
      workoutId: ownerWorkout.id,
      exerciseId: benchPress.id,
      sets: 4,
      reps: 8,
      weight: 185.0,
    },
  });

  await prisma.log.create({
    data: {
      workoutId: notOwnerWorkout.id,
      exerciseId: squat.id,
      sets: 5,
      reps: 5,
      weight: 225.0,
    },
  });

  console.log('Seed complete!');
  console.log('Admin:     admin@example.com / Password123!');
  console.log('Owner:     owner@example.com / Password123!');
  console.log('Not-owner: not-owner@example.com / Password123!');
  console.log('Exercises: Bench Press(' + benchPress.id + '), Squat(' + squat.id + '), Deadlift(' + deadlift.id + ')');
  console.log('Workouts:  Owner workout id=' + ownerWorkout.id + ', Not-owner workout id=' + notOwnerWorkout.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
