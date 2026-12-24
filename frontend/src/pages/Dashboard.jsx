import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboardStats();
      setStats({
        total: data.total ?? 0,
        pending: data.pending ?? 0,
        inProgress: data.inProgress ?? 0,
        resolved: data.resolved ?? 0,
      });
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const toPercent = (count) =>
    stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Complaint Dashboard</h1>
          <p className="page-subtitle">
            Monitor campus facility issues and track resolution progress in real time.
          </p>
        </div>
        <div className="page-header__actions">
          <button type="button" className="btn btn--ghost" onClick={fetchStats} disabled={loading}>
            Refresh
          </button>
          <Link to="/submit" className="btn btn--primary">
            + Submit Complaint
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert--error" role="alert">
          {error}
        </div>
      )}

      <div className="stats-grid">
        <article className="stat-card stat-card--total">
          <span className="stat-card__label">Total Complaints</span>
          <strong className="stat-card__value">{loading ? '—' : stats.total}</strong>
          <span className="stat-card__meta">All submitted records</span>
        </article>

        <article className="stat-card stat-card--pending">
          <span className="stat-card__label">Pending</span>
          <strong className="stat-card__value">{loading ? '—' : stats.pending}</strong>
          <span className="stat-card__meta">{toPercent(stats.pending)}% of total</span>
        </article>

        <article className="stat-card stat-card--progress">
          <span className="stat-card__label">In Progress</span>
          <strong className="stat-card__value">{loading ? '—' : stats.inProgress}</strong>
          <span className="stat-card__meta">{toPercent(stats.inProgress)}% of total</span>
        </article>

        <article className="stat-card stat-card--resolved">
          <span className="stat-card__label">Resolved</span>
          <strong className="stat-card__value">{loading ? '—' : stats.resolved}</strong>
          <span className="stat-card__meta">{toPercent(stats.resolved)}% of total</span>
        </article>
      </div>

      <div className="panel">
        <div className="panel__header">
          <h2>Status Distribution</h2>
          <Link to="/complaints" className="text-link">
            View all complaints →
          </Link>
        </div>

        <div className="distribution-bar" role="img" aria-label="Complaint status distribution">
          {stats.total > 0 ? (
            <>
              <span
                className="distribution-bar__seg distribution-bar__seg--pending"
                style={{ width: `${toPercent(stats.pending)}%` }}
                title={`Pending: ${stats.pending}`}
              />
              <span
                className="distribution-bar__seg distribution-bar__seg--progress"
                style={{ width: `${toPercent(stats.inProgress)}%` }}
                title={`In Progress: ${stats.inProgress}`}
              />
              <span
                className="distribution-bar__seg distribution-bar__seg--resolved"
                style={{ width: `${toPercent(stats.resolved)}%` }}
                title={`Resolved: ${stats.resolved}`}
              />
            </>
          ) : (
            <span className="distribution-bar__empty">No complaint records yet</span>
          )}
        </div>

        <div className="legend">
          <span>
            <i className="legend__dot legend__dot--pending" /> Pending ({stats.pending})
          </span>
          <span>
            <i className="legend__dot legend__dot--progress" /> In Progress ({stats.inProgress})
          </span>
          <span>
            <i className="legend__dot legend__dot--resolved" /> Resolved ({stats.resolved})
          </span>
        </div>
      </div>

      <div className="quick-links">
        <Link to="/submit" className="quick-card">
          <h3>Raise a New Complaint</h3>
          <p>Report classroom, lab, library, washroom, electricity, or internet issues.</p>
        </Link>
        <Link to="/complaints" className="quick-card">
          <h3>Manage All Complaints</h3>
          <p>Search by roll number, filter by category or status, and update progress.</p>
        </Link>
      </div>
    </section>
  );
}

export default Dashboard;
