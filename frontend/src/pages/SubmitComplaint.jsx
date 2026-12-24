import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleCreate = async (payload) => {
    const created = await createComplaint(payload);
    setCreatedComplaint(created);
  };

  return (
    <section className="page page--narrow">
      <div className="page-header">
        <div>
          <h1>Submit a Complaint</h1>
          <p className="page-subtitle">
            Provide accurate details about the campus facility issue so it can be resolved quickly.
          </p>
        </div>
        <Link to="/complaints" className="btn btn--ghost">
          View All Complaints
        </Link>
      </div>

      {createdComplaint && (
        <div className="alert alert--success" role="status">
          <div>
            <strong>Complaint submitted successfully!</strong> Reference ID:{' '}
            <span className="mono">{createdComplaint._id}</span> (Status: {createdComplaint.status})
          </div>
          <div className="alert__actions">
            <Link to={`/complaints/${createdComplaint._id}`} className="text-link">
              View Details →
            </Link>
          </div>
        </div>
      )}

      <ComplaintForm onSubmit={handleCreate} submitLabel="Submit Complaint" />
    </section>
  );
}

export default SubmitComplaint;
