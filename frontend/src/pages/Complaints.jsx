import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintList from '../components/ComplaintList';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_STATUSES,
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from '../services/complaint.service';

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getComplaints({ rollNumber, category, status });
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, [rollNumber, category, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchComplaints();
    }, 200);
    return () => clearTimeout(timer);
  }, [fetchComplaints]);

  const handleStatusChange = async (id, nextStatus) => {
    setBusyId(id);
    setError('');
    setNotice('');
    try {
      await updateComplaint(id, { status: nextStatus });
      setNotice(`Complaint status updated to "${nextStatus}".`);
      await fetchComplaints();
    } catch (err) {
      setError(err.message || 'Failed to update complaint status.');
    } finally {
      setBusyId('');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this complaint?');
    if (!confirmed) return;

    setBusyId(id);
    setError('');
    setNotice('');
    try {
      await deleteComplaint(id);
      setNotice('Complaint deleted successfully.');
      await fetchComplaints();
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    } finally {
      setBusyId('');
    }
  };

  const clearFilters = () => {
    setRollNumber('');
    setCategory('All');
    setStatus('All');
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage facility issues.
          </p>
        </div>
        <Link to="/submit" className="btn btn--primary">
          + Submit Complaint
        </Link>
      </div>

      <div className="filter-bar">
        <div className="filter-group filter-group--search">
          <label htmlFor="searchRoll">Search by Roll Number</label>
          <input
            id="searchRoll"
            type="search"
            placeholder="e.g., 23CSE101"
            value={rollNumber}
            onChange={(event) => setRollNumber(event.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filterCategory">Category</label>
          <select
            id="filterCategory"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>
            {COMPLAINT_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filterStatus">Status</label>
          <select
            id="filterStatus"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            {COMPLAINT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className="btn btn--ghost filter-clear" onClick={clearFilters}>
          Clear Filters
        </button>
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

      {loading ? (
        <div className="panel loading-box">Loading complaints...</div>
      ) : (
        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          busyId={busyId}
        />
      )}
    </section>
  );
}

export default Complaints;
