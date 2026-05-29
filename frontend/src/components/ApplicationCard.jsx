const STATUS_COLORS = {
  Applied: '#3b82f6',
  OA: '#8b5cf6',
  Interview: '#eab308',
  Rejected: '#ef4444',
  Offer: '#22c55e',
};

const ApplicationCard = ({ application, onEdit, onDelete }) => {
  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.slice(0, 10).split('-').map(Number);
    const d = new Date(year, month - 1, day);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="application-card">
      <div className="card-header">
        <div className="card-title-group">
          <h3 className="card-company">{application.company}</h3>
          <span className="card-role">{application.role}</span>
        </div>
        <span
          className="status-badge"
          style={{ backgroundColor: STATUS_COLORS[application.status] || '#6b7280' }}
        >
          {application.status}
        </span>
      </div>
      <div className="card-body">
        <span className="card-date">{formatDate(application.application_date)}</span>
        {application.notes && (
          <p className="card-notes">{application.notes}</p>
        )}
      </div>
      <div className="card-actions">
        <button onClick={() => onEdit(application)} className="btn btn-sm btn-edit">
          Edit
        </button>
        <button onClick={() => onDelete(application)} className="btn btn-sm btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default ApplicationCard;
