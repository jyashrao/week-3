const Ticket = require('../models/Ticket');

/**
 * @desc    Get all tickets (Everyone: Student, Educator, Admin)
 * @route   GET /api/support-shared/all
 * @access  Private
 */
const getAllTicketsShared = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .populate('user', 'name email picture')
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching shared tickets' });
  }
};

/**
 * @desc    Update ticket status (Admin & Educator Only)
 * @route   PUT /api/support-shared/status/:id
 * @access  Private
 */
const updateTicketStatusShared = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ message: 'Ticket not found' });
    }

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllTicketsShared,
  updateTicketStatusShared,
};
