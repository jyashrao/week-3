const express = require('express');
const router = express.Router();
const { getCourses, createCourse, updateCourse, deleteCourse } = require('../controllers/courseController');
const { createCourseRobust } = require('../controllers/courseFixController');
const { protect, authorize } = require('../middleware/authMiddleware');

/**
 * COURSE ROUTES
 * Used by Jeet/Janmejay for Dashboard and Course listings
 */

// Public route to get courses
router.get('/', getCourses);

// Admin routes
router.post('/', protect, authorize('Admin'), createCourseRobust);
router.route('/:id')
  .put(protect, authorize('Admin'), updateCourse)
  .delete(protect, authorize('Admin'), deleteCourse);

router.get('/test', (req, res) => res.json({ message: 'Course Route Skeleton Working' }));

module.exports = router;
