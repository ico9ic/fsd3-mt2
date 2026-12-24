import { useState } from 'react';
import { COMPLAINT_CATEGORIES } from '../services/complaint.service';

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: 'Classroom',
  location: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ComplaintForm({ onSubmit, initialValues, submitLabel = 'Submit Complaint', isEditing = false }) {
  const [formData, setFormData] = useState(initialValues || INITIAL_FORM);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const validate = () => {
    if (formData.studentName.trim().length < 2) {
      return 'Student name must be at least 2 characters.';
    }
    if (formData.rollNumber.trim().length < 2) {
      return 'Roll number must be at least 2 characters.';
    }
    if (!EMAIL_PATTERN.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!COMPLAINT_CATEGORIES.includes(formData.category)) {
      return 'Please select a valid complaint category.';
    }
    if (formData.location.trim().length < 2) {
      return 'Location must be at least 2 characters.';
    }
    if (formData.description.trim().length < 10) {
      return 'Description must be at least 10 characters.';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim(),
        email: formData.email.trim(),
        category: formData.category,
        location: formData.location.trim(),
        description: formData.description.trim(),
      });
      if (!isEditing) {
        setFormData(INITIAL_FORM);
      }
    } catch (err) {
      setError(err.message || 'Failed to save complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="e.g., Aarav Sharma"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="e.g., 23CSE101"
            value={formData.rollNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g., student@campus.edu"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {COMPLAINT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-group--full">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Block B, Room 204 / Main Library 2nd Floor"
            value={formData.location}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group form-group--full">
          <label htmlFor="description">Complaint Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            placeholder="Describe the facility issue clearly (at least 10 characters)..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Submitting...' : submitLabel}
        </button>
        {!isEditing && (
          <p className="form-hint">
            Every new complaint is automatically recorded with status <strong>Pending</strong>.
          </p>
        )}
      </div>
    </form>
  );
}

export default ComplaintForm;
