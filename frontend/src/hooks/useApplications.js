import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

const useApplications = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApplications = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams();
      if (params.search) query.set('search', params.search);
      if (params.status) query.set('status', params.status);
      const { data } = await api.get(`/applications?${query.toString()}`);
      if (data.success) setApplications(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    setStatsLoading(true);
    setError(null);
    try {
      const { data } = await api.get('/applications/stats');
      if (data.success) setStats(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch stats');
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const createApplication = async (appData) => {
    try {
      const { data } = await api.post('/applications', appData);
      if (data.success) {
        setApplications((prev) => [data.data, ...prev]);
      }
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create application');
      throw err;
    }
  };

  const updateApplication = async (id, appData) => {
    try {
      const { data } = await api.put(`/applications/${id}`, appData);
      if (data.success) {
        setApplications((prev) =>
          prev.map((app) => (app.id === id ? data.data : app))
        );
      }
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update application');
      throw err;
    }
  };

  const deleteApplication = async (id) => {
    try {
      const { data } = await api.delete(`/applications/${id}`);
      if (data.success) {
        setApplications((prev) => prev.filter((app) => app.id !== id));
      }
      return data;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete application');
      throw err;
    }
  };

  return {
    applications,
    stats,
    loading,
    statsLoading,
    error,
    fetchApplications,
    fetchStats,
    createApplication,
    updateApplication,
    deleteApplication,
  };
};

export default useApplications;
