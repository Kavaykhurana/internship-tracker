const { pool } = require('../config/db');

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

    const total = await pool.query(
      'SELECT COUNT(*)::int as count FROM applications WHERE user_id = $1',
      [userId]
    );

    const offers = await pool.query(
      'SELECT COUNT(*)::int as count FROM applications WHERE user_id = $1 AND status = $2',
      [userId, 'Offer']
    );

    const interviews = await pool.query(
      'SELECT COUNT(*)::int as count FROM applications WHERE user_id = $1 AND status = $2',
      [userId, 'Interview']
    );

    const rejections = await pool.query(
      'SELECT COUNT(*)::int as count FROM applications WHERE user_id = $1 AND status = $2',
      [userId, 'Rejected']
    );

    res.json({
      success: true,
      data: {
        total: total.rows[0].count,
        offers: offers.rows[0].count,
        interviews: interviews.rows[0].count,
        rejections: rejections.rows[0].count,
      },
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
    if (!application_date) {
      return res.status(400).json({ success: false, message: 'Application date is required.' });
    }

    const validStatuses = ['Applied', 'OA', 'Interview', 'Rejected', 'Offer'];
    const appStatus = status && validStatuses.includes(status) ? status : 'Applied';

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

    const validStatuses = ['Applied', 'OA', 'Interview', 'Rejected', 'Offer'];
    const updatedStatus = status !== undefined && validStatuses.includes(status)
      ? status
      : current.status;
    const updatedNotes = notes !== undefined ? notes : current.notes;

    const result = await pool.query(
      'UPDATE applications SET company = $1, role = $2, status = $3, application_date = $4, notes = $5 WHERE id = $6 RETURNING *',
      [updatedCompany, updatedRole, updatedStatus, updatedDate, updatedNotes, id]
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

    await pool.query('DELETE FROM applications WHERE id = $1', [id]);

    res.json({ success: true, message: 'Application deleted successfully.' });
    } catch (error) {
    next(error);
  }
};

module.exports = { getApplications, getStats, createApplication, updateApplication, deleteApplication };
