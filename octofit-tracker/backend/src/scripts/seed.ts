import mongoose from 'mongoose';
import { Activity, Leaderboard, Team, User, Workout } from '../models.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');

    await Promise.all([
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Team.deleteMany({}),
      User.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.create([
      {
        username: 'alex-morgan',
        email: 'alex.morgan@example.com',
        name: 'Alex Morgan',
        avatar: 'https://i.pravatar.cc/150?img=12',
      },
      {
        username: 'jamie-lee',
        email: 'jamie.lee@example.com',
        name: 'Jamie Lee',
        avatar: 'https://i.pravatar.cc/150?img=32',
      },
      {
        username: 'taylor-reed',
        email: 'taylor.reed@example.com',
        name: 'Taylor Reed',
        avatar: 'https://i.pravatar.cc/150?img=47',
      },
    ]);

    await Team.create([
      {
        name: 'Morning Movers',
        description: 'A friendly team building consistent morning habits.',
        members: [users[0]._id, users[1]._id],
      },
      {
        name: 'Weekend Warriors',
        description: 'Training together for stronger weekends.',
        members: [users[1]._id, users[2]._id],
      },
    ]);

    await Activity.create([
      {
        user: users[0]._id,
        type: 'Running',
        duration: 35,
        points: 70,
        completedAt: new Date('2026-08-24T07:30:00Z'),
      },
      {
        user: users[1]._id,
        type: 'Cycling',
        duration: 45,
        points: 90,
        completedAt: new Date('2026-08-25T17:15:00Z'),
      },
      {
        user: users[2]._id,
        type: 'Yoga',
        duration: 30,
        points: 45,
        completedAt: new Date('2026-08-26T06:45:00Z'),
      },
    ]);

    await Leaderboard.create([
      { user: users[1]._id, points: 410, rank: 1 },
      { user: users[0]._id, points: 365, rank: 2 },
      { user: users[2]._id, points: 290, rank: 3 },
    ]);

    await Workout.create([
      {
        title: 'Foundation Strength',
        description: 'A balanced full-body session for building strength.',
        difficulty: 'Beginner',
        duration: 30,
        activityType: 'Strength',
      },
      {
        title: 'Tempo Run Builder',
        description: 'A paced running workout to improve endurance.',
        difficulty: 'Intermediate',
        duration: 40,
        activityType: 'Running',
      },
      {
        title: 'Restore and Reset',
        description: 'Mobility-focused practice for recovery days.',
        difficulty: 'Beginner',
        duration: 25,
        activityType: 'Yoga',
      },
    ]);

    console.log('Seeded users, teams, activities, leaderboard, and workouts');

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
