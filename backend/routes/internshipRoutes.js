const express = require('express');
const router = express.Router();
const { getInternships, createInternship, updateInternship, deleteInternship } = require('../controllers/internshipController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getInternships);

// Admin routes
router.post('/', protect, authorize('Admin'), createInternship);
router.route('/:id')
  .put(protect, authorize('Admin'), updateInternship)
  .delete(protect, authorize('Admin'), deleteInternship);

module.exports = router;