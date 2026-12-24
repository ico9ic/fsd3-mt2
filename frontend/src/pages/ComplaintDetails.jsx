import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import StatusBadge from '../components/StatusBadge';
import {
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaintById,
  updateComplaint,
} from '../services/complaint.service';

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const loadComplaint = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getComplaintById(id);
        setComplaint(data);
        setSelectedStatus(data.status);
      } catch (err) {
        setError(err.message || 'Unable to load complaint details.');
      } finally {
        setLoading(false);
      }
    };

    loadComplaint();
  }, [id]);

  const handleStatusUpdate = async () => {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const updated = await updateComplaint(id, { status: selectedStatus });
      setComplaint(updated);
      setSelectedStatus(updated.status);
      setNotice(`Status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    setError('');
    setNotice('');
    const updated = await updateComplaint(id, { ...payload, status: selectedStatus });
    setComplaint(updated);
    setEditing(false);
    setNotice('Complaint details updated successfully.');
  };

  const handleDelete = async () => {
    const confirmed = window.confirm('Are you sure you want to permanently delete this complaint?');
    if (!confirmed) return;

    setSaving(true);
    setError('');
    try {
      await deleteComplaint(id);
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setSaving(false);
    }
  };

  const formatTimestamp = (value) =>
    value
      ? new Date(value).toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : '—';

  if (loading) {
    return (
      <section className="page page--narrow">
        <div className="panel loading-box">Loading complaint details...</div>
      </section>
    );
  }

  if (error && !complaint) {
    return (
      <section className="page page--narrow">
        <div className="alert alert--error" role="alert">
          {error}
        </div>
        <Link to="/complaints" className="btn btn--ghost">
          ← Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section className="page page--narrow">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            ← Back to All Complaints
          </Link>
          <h1>Complaint Details</h1>
          <p className="page-subtitle mono">ID: {complaint._id}</p>
        </div>
        <StatusBadge status={complaint.status} />
      </div>

      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <div className="alert alert--success" role="status">
          {notice}
        </div>
      )}

      {editing ? (
        <div className="stack">
          <ComplaintForm
            initialValues={{
              studentName: complaint.studentName,
              rollNumber: complaint.rollNumber,
              email: complaint.email,
              category: complaint.category,
              location: complaint.location,
              description: complaint.description,
            }}
            onSubmit={handleEditSubmit}
            submitLabel="Save Changes"
            isEditing
          />
          <button type="button" className="btn btn--ghost" onClick={() => setEditing(false)}>
            Cancel Edit
          </button>
        </div>
      ) : (
        <div className="panel details-card">
          <dl className="details-grid">
            <div>
              <dt>Student Name</dt>
              <dd>{complaint.studentName}</dd>
            </div>
            <div>
              <dt>Roll Number</dt>
              <dd className="mono">{complaint.rollNumber}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{complaint.email}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>
                <span className="category-chip">{complaint.category}</span>
              </dd>
            </div>
            <div className="details-grid__full">
              <dt>Location</dt>
              <dd>{complaint.location}</dd>
            </div>
            <div className="details-grid__full">
              <dt>Description</dt>
              <dd className="description-text">{complaint.description}</dd>
            </div>
            <div>
              <dt>Created At</dt>
              <dd>{formatTimestamp(complaint.createdAt)}</dd>
            </div>
            <div>
              <dt>Last Updated</dt>
              <dd>{formatTimestamp(complaint.updatedAt)}</dd>
            </div>
          </dl>

          <hr className="divider" />

          <div className="status-control">
            <div className="form-group">
              <label htmlFor="statusSelect">Update Complaint Status</label>
              <select
                id="statusSelect"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
              >
                {COMPLAINT_STATUSES.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="status-control__buttons">
              <button
                type="button"
                className="btn btn--primary"
                disabled={saving || selectedStatus === complaint.status}
                onClick={handleStatusUpdate}
              >
                {saving ? 'Updating...' : 'Update Status'}
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                disabled={saving}
                onClick={() => setEditing(true)}
              >
                Edit Details
              </button>
              <button
                type="button"
                className="btn btn--danger"
                disabled={saving}
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default ComplaintDetails;
