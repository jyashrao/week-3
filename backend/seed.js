const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load Models
const Course = require('./models/Course');
const User = require('./models/User');
const Internship = require('./models/Internship');

// Load env vars
dotenv.config();

const users = [
  {
    name: 'Admin User',
    email: 'admin@enginow.in',
    password: 'password123',
    role: 'Admin',
  },
  {
    name: 'Student User',
    email: 'student@enginow.in',
    password: 'password123',
    role: 'Student',
  },
  {
    name: 'Recruiter User',
    email: 'recruiter@enginow.in',  
    password: 'password123',
    role: 'Recruiter',
  },
];

// Demo data for the team
const courses = [
  { 
    title: 'Data Structures & Algorithms', 
    instructor: 'Rahul M.', 
    duration: '40 Hrs', 
    rating: 4.8, 
    tag: 'Bestseller',
    category: 'DSA'
  },
  { 
    title: 'Full Stack MERN Bootcamp', 
    instructor: 'Priya K.', 
    duration: '60 Hrs', 
    rating: 4.9, 
    tag: 'New',
    category: 'Web Development'
  },
  { 
    title: 'Operating Systems Mastery', 
    instructor: 'Amit S.', 
    duration: '25 Hrs', 
    rating: 4.7, 
    tag: null,
    category: 'Core Engineering'
  },
  { 
    title: 'Gen AI with JS', 
    instructor: 'Jeet B.', 
    duration: '30 Hrs', 
    rating: 4.8, 
    tag: 'Bestseller',
    category: 'AI'
  },
  { 
    title: 'MLOps Engineering', 
    instructor: 'Rahul M.', 
    duration: '40 Hrs', 
    rating: 4.7, 
    tag: null,
    category: 'AI'
  },
];

const internships = [
  { title: 'Frontend Developer Intern', company: 'Enginow Tech', location: 'Remote', stipend: '₹10k - 15k / mo', type: 'Pre-Placement Offer', category: 'Web Development' },
  { title: 'AI & Data Science Intern', company: 'NextGen Solutions', location: 'Hybrid', stipend: '₹12k / mo', type: '2 Months', category: 'AI' },
  { title: 'Backend Engineering Intern', company: 'CloudScale', location: 'Remote', stipend: '₹15k / mo', type: '3 Months', category: 'Web Development' },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Course.deleteMany();
    await User.deleteMany();
    await Internship.deleteMany();
    console.log('Old data cleared...');

    // 1. Create Users first to get IDs
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@enginow.in',
      password: 'password123',
      role: 'Admin',
    });

    const educatorUser = await User.create({
      name: 'Rahul Educator',
      email: 'teacher@enginow.in',
      password: 'password123',
      role: 'Educator',
      teacherId: 'EDU-2026-0001'
    });

    const studentUserObj = await User.create({
      name: 'Student User',
      email: 'student@enginow.in',
      password: 'password123',
      role: 'Student',
    });

    // 2. Create Courses linked to the Educator ID
    const coursesWithIds = [
      { title: 'Data Structures & Algorithms', instructor: educatorUser._id, duration: '40 Hrs', rating: 4.8, tag: 'Bestseller', category: 'DSA' },
      { title: 'Full Stack MERN Bootcamp', instructor: educatorUser._id, duration: '60 Hrs', rating: 4.9, tag: 'New', category: 'Web Development' },
      { title: 'Operating Systems Mastery', instructor: adminUser._id, duration: '25 Hrs', rating: 4.7, tag: null, category: 'Core Engineering' },
    ];

    const seededCourses = await Course.insertMany(coursesWithIds);
    await Internship.insertMany(internships);

    // 3. Update student progress with a seeded course
    studentUserObj.progress = [
      {
        course: seededCourses[0]._id, // DSA
        lessonsCompleted: ['lesson_1', 'lesson_2'],
        percentComplete: 45,
        lastAccessed: new Date()
      }
    ];
    await studentUserObj.save();

    console.log('Data & Users Seeded Successfully! ✅');
    process.exit();
  } catch (err) {
    console.error(`Error with seeding: ${err.message} ❌`);
    process.exit(1);
  }
};

seedDatabase();
