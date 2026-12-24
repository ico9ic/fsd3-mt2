import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ComplaintList({ complaints, onStatusChange, onDelete, busyId }) {
  if (!complaints || complaints.length === 0) {
    return (
      <div className="empty-state">
        <h3>No complaints found</h3>
        <p>Try adjusting your search or filter criteria, or submit a new facility complaint.</p>
        <Link to="/submit" className="btn btn--primary">
          Submit Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="complaints-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No.</th>
            <th>Category</th>
            <th>Location</th>
            <th>Status</th>
            <th>Submitted</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((complaint) => {
            const isBusy = busyId === complaint._id;
            const createdDate = complaint.createdAt
              ? new Date(complaint.createdAt).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : '—';

            return (
              <tr key={complaint._id}>
                <td>
                  <div className="cell-primary">{complaint.studentName}</div>
                  <div className="cell-secondary">{complaint.email}</div>
                </td>
                <td className="mono">{complaint.rollNumber}</td>
                <td>
                  <span className="category-chip">{complaint.category}</span>
                </td>
                <td>{complaint.location}</td>
                <td>
                  <StatusBadge status={complaint.status} />
                </td>
                <td className="cell-secondary">{createdDate}</td>
                <td className="actions-cell">
                  <Link
                    to={`/complaints/${complaint._id}`}
                    className="btn btn--sm btn--ghost"
                  >
                    Details
                  </Link>

                  {complaint.status !== 'In Progress' && (
                    <button
                      type="button"
                      className="btn btn--sm btn--warning"
                      disabled={isBusy}
                      onClick={() => onStatusChange(complaint._id, 'In Progress')}
                    >
                      In Progress
                    </button>
                  )}

                  {complaint.status !== 'Resolved' && (
                    <button
                      type="button"
                      className="btn btn--sm btn--success"
                      disabled={isBusy}
                      onClick={() => onStatusChange(complaint._id, 'Resolved')}
                    >
                      Resolve
                    </button>
                  )}

                  <button
                    type="button"
                    className="btn btn--sm btn--danger"
                    disabled={isBusy}
                    onClick={() => onDelete(complaint._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ComplaintList;
