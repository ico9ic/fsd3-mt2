const mongoose = require('mongoose');

const VALID_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const VALID_STATUSES = ['Pending', 'In Progress', 'Resolved'];

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const complaintSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Student name must be at least 2 characters'],
      maxlength: [100, 'Student name cannot exceed 100 characters'],
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
      minlength: [2, 'Roll number must be at least 2 characters'],
      maxlength: [40, 'Roll number cannot exceed 40 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [emailRegex, 'Please provide a valid email address'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: VALID_CATEGORIES,
        message: 'Category must be one of: ' + VALID_CATEGORIES.join(', '),
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [2, 'Location must be at least 2 characters'],
      maxlength: [150, 'Location cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: VALID_STATUSES,
        message: 'Status must be one of: ' + VALID_STATUSES.join(', '),
      },
      default: 'Pending',
    },
  },
  {
    timestamps: true,
    collection: 'complaints',
  }
);

complaintSchema.index({ rollNumber: 1 });
complaintSchema.index({ category: 1 });
complaintSchema.index({ status: 1 });

const Complaint = mongoose.model('Complaint', complaintSchema);

module.exports = {
  Complaint,
  VALID_CATEGORIES,
  VALID_STATUSES,
};
