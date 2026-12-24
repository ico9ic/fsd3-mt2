function StatusBadge({ status }) {
  const normalized = (status || 'Pending').toLowerCase().replace(/\s+/g, '-');

  return (
    <span className={`status-badge status-badge--${normalized}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {status || 'Pending'}
    </span>
  );
}

export default StatusBadge;
