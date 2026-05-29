const { pool } = require('../config/db');

const validStatuses = ['Applied', 'OA', 'Interview', 'Rejected', 'Offer'];

const isValidDate = (dateValue) => {
  if (!dateValue) return false;
  const date = new Date(dateValue);
  return !Number.isNaN(date.getTime());
};

const getApplications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { search, status } = req.query;

    let query = 'SELECT * FROM applications WHERE user_id = $1';
    const params = [userId];
    let paramIndex = 2;

    if (search) {
      query += ` AND (company ILIKE $${paramIndex} OR role ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (status) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid application status.' });
      }
      query += ` AND status = $${paramIndex}`;
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);

    res.json({ success: true, data: result.rows });
  } catch (error) {
    next(error);
  }
};

const getStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE status = 'Offer')::int AS offers,
        COUNT(*) FILTER (WHERE status = 'Interview')::int AS interviews,
        COUNT(*) FILTER (WHERE status = 'Rejected')::int AS rejections
      FROM applications
      WHERE user_id = $1`,
      [userId]
    );

    const stats = result.rows[0];

    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const createApplication = async (req, res, next) => {
  try {
    const { company, role, status, application_date, notes } = req.body;

    if (!company || !company.trim()) {
      return res.status(400).json({ success: false, message: 'Company name is required.' });
    }
    if (!role || !role.trim()) {
      return res.status(400).json({ success: false, message: 'Role is required.' });
    }
    if (!isValidDate(application_date)) {
      return res.status(400).json({ success: false, message: 'Application date is required.' });
    }

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid application status.' });
    }

    const appStatus = status || 'Applied';

    const result = await pool.query(
      'INSERT INTO applications (company, role, status, application_date, notes, user_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [company.trim(), role.trim(), appStatus, application_date, notes || null, req.user.id]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const existing = await pool.query(
      'SELECT * FROM applications WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    const { company, role, status, application_date, notes } = req.body;
    const current = existing.rows[0];

    const updatedCompany = company !== undefined ? company.trim() : current.company;
    const updatedRole = role !== undefined ? role.trim() : current.role;
    const updatedDate = application_date !== undefined ? application_date : current.application_date;

    if (!updatedCompany) {
      return res.status(400).json({ success: false, message: 'Company name is required.' });
    }
    if (!updatedRole) {
      return res.status(400).json({ success: false, message: 'Role is required.' });
    }
    if (!isValidDate(updatedDate)) {
      return res.status(400).json({ success: false, message: 'Application date is required.' });
    }
    if (status !== undefined && !validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid application status.' });
    }

    const updatedStatus = status !== undefined ? status : current.status;
    const updatedNotes = notes !== undefined ? notes : current.notes;

    const result = await pool.query(
      'UPDATE applications SET company = $1, role = $2, status = $3, application_date = $4, notes = $5 WHERE id = $6 AND user_id = $7 RETURNING *',
      [updatedCompany, updatedRole, updatedStatus, updatedDate, updatedNotes, id, userId]
    );

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const existing = await pool.query(
      'SELECT id FROM applications WHERE id = $1 AND user_id = $2',
      [id, userId]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    await pool.query('DELETE FROM applications WHERE id = $1 AND user_id = $2', [id, userId]);

    res.json({ success: true, message: 'Application deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getApplications, getStats, createApplication, updateApplication, deleteApplication };
