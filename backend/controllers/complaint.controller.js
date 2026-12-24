const mongoose = require('mongoose');
const { Complaint, VALID_CATEGORIES, VALID_STATUSES } = require('../models/Complaint');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// POST /api/complaints
const createComplaint = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, category, location, description } = req.body;

    // Force initial status to Pending as required
    const complaint = await Complaint.create({
      studentName,
      rollNumber,
      email,
      category,
      location,
      description,
      status: 'Pending',
    });

    return res.status(201).json(complaint);
  } catch (error) {
    return next(error);
  }
};

// GET /api/complaints
const getAllComplaints = async (req, res, next) => {
  try {
    const { rollNumber, category, status } = req.query;
    const filter = {};

    if (rollNumber && rollNumber.trim()) {
      filter.rollNumber = { $regex: escapeRegex(rollNumber.trim()), $options: 'i' };
    }

    if (category && category !== 'All') {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({ message: 'Invalid category filter' });
      }
      filter.category = category;
    }

    if (status && status !== 'All') {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({ message: 'Invalid status filter' });
      }
      filter.status = status;
    }

    const complaints = await Complaint.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(complaints);
  } catch (error) {
    return next(error);
  }
};

// GET /api/complaints/:id
const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    return next(error);
  }
};

// PUT /api/complaints/:id
const updateComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const allowedFields = [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field) && req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const complaint = await Complaint.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json(complaint);
  } catch (error) {
    return next(error);
  }
};

// DELETE /api/complaints/:id
const deleteComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid complaint ID' });
    }

    const complaint = await Complaint.findByIdAndDelete(id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    return res.status(200).json({
      message: 'Complaint deleted successfully',
      id: complaint._id,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
};
