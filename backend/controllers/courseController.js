const Course = require('../models/Course');

/**
 * Course Controllers
 * Handles logic for fetching course data with dynamic sorting
 */

const getCourses = async (req, res) => {
    try {
        // Industry Pattern: Dynamic query handling
        let query = Course.find();

        // Sorting Logic
        if (req.query.sort === 'rating') {
            query = query.sort('-rating');
        } else if (req.query.sort === 'bestseller') {
            query = query.sort('-enrollments');
        } else {
            query = query.sort('-createdAt');
        }

        // Limit for Landing Page
        if (req.query.limit) {
            query = query.limit(parseInt(req.query.limit));
        }

        const courses = await query;
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * @desc    Create new course (Admin)
 * @route   POST /api/courses
 */
const createCourse = async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error creating course' });
    }
};

/**
 * @desc    Delete course (Admin)
 * @route   DELETE /api/courses/:id
 */
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        await course.deleteOne();
        res.json({ message: 'Course removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

/**
 * @desc    Update course (Admin)
 * @route   PUT /api/courses/:id
 */
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(course);
    } catch (error) {
        res.status(500).json({ message: 'Error updating course' });
    }
};

module.exports = {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
};
