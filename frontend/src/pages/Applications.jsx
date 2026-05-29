import { useState, useEffect, useCallback, useRef } from 'react';
import ApplicationCard from '../components/ApplicationCard';
import ApplicationForm from '../components/ApplicationForm';
import SearchFilter from '../components/SearchFilter';
import useApplications from '../hooks/useApplications';

const Applications = () => {
  const {
    applications,
    loading,
    fetchApplications,
    createApplication,
    updateApplication,
    deleteApplication,
  } = useApplications();

  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const debounceRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadApps = useCallback(() => {
    const params = {};
    if (search.trim()) params.search = search;
    if (status) params.status = status;
    fetchApplications(params);
  }, [search, status, fetchApplications]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(loadApps, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [loadApps]);

  useEffect(() => {
    loadApps();
  }, []);

  const handleAdd = () => {
    setEditingApp(null);
    setShowForm(true);
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingApp) {
        await updateApplication(editingApp.id, formData);
        showToast('Application updated successfully!');
      } else {
        await createApplication(formData);
        showToast('Application added successfully!');
      }
      setShowForm(false);
      setEditingApp(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Something went wrong.', 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm) return;
    try {
      await deleteApplication(deleteConfirm.id);
      showToast('Application deleted.');
      setDeleteConfirm(null);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete.', 'error');
    }
  };

  return (
    <div className="page">
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}

      <div className="page-header">
        <div>
          <h1>Applications</h1>
          <p>Manage your internship applications</p>
        </div>
        <button onClick={handleAdd} className="btn btn-primary">
          + Add Application
        </button>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      {loading ? (
        <div className="loading-container">
          <div className="spinner" />
        </div>
      ) : applications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">&#128270;</div>
          <h3>No applications found</h3>
          <p>
            {search || status
              ? 'Try different search criteria'
              : 'Start by adding your first application!'}
          </p>
          {!search && !status && (
            <button onClick={handleAdd} className="btn btn-primary">
              + Add Application
            </button>
          )}
        </div>
      ) : (
        <div className="applications-grid">
          {applications.map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              onEdit={handleEdit}
              onDelete={(app) => setDeleteConfirm(app)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <ApplicationForm
          initialData={editingApp}
          onSubmit={handleFormSubmit}
          onClose={() => { setShowForm(false); setEditingApp(null); }}
          loading={formLoading}
        />
      )}

      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal-content modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Delete Application</h2>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to delete the application for{' '}
                <strong>{deleteConfirm.company}</strong> - <strong>{deleteConfirm.role}</strong>?
              </p>
              <div className="modal-actions">
                <button onClick={() => setDeleteConfirm(null)} className="btn btn-outline">
                  Cancel
                </button>
                <button onClick={handleDeleteConfirm} className="btn btn-delete">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;
