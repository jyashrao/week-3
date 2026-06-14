const Internship = require('../models/Internship');

/**
 * @desc    Get all internships
 * @route   GET /api/internships
 * @access  Public
 */
const getInternships = async (req, res) => {
  try {
    const internships = await Internship.find({ isOpen: true });
    res.json(internships);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

/**
 * @desc    Create an internship (Admin only)
 * @route   POST /api/internships
 * @access  Private/Admin
 */
const createInternship = async (req, res) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json(internship);
  } catch (error) {
    res.status(500).json({ message: 'Error creating internship' });
  }
};

/**
 * @desc    Update internship (Admin)
 * @route   PUT /api/internships/:id
 */
const updateInternship = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!internship) return res.status(404).json({ message: 'Internship not found' });
    res.json(internship);
  } catch (error) {
    res.status(500).json({ message: 'Error updating internship' });
  }
};

/**
 * @desc    Delete internship (Admin)
 * @route   DELETE /api/internships/:id
 */
const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) return res.status(404).json({ message: 'Internship not found' });
    await internship.deleteOne();
    res.json({ message: 'Internship removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getInternships, createInternship, updateInternship, deleteInternship };