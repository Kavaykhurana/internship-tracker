const { pool } = require('../config/db');

const getApplications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { search, status } = req.query;

    let query = 'SELECT * FROM applications WHERE user_id = ?';
    const params = [userId];

    if (search) {
      query += ' AND (company LIKE ? OR role LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.execute(query, params);

    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

const getStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [total] = await pool.execute(
      'SELECT COUNT(*) as count FROM applications WHERE user_id = ?',
      [userId]
    );

    const [offers] = await pool.execute(
      'SELECT COUNT(*) as count FROM applications WHERE user_id = ? AND status = ?',
      [userId, 'Offer']
    );

    const [interviews] = await pool.execute(
      'SELECT COUNT(*) as count FROM applications WHERE user_id = ? AND status = ?',
      [userId, 'Interview']
    );

    const [rejections] = await pool.execute(
      'SELECT COUNT(*) as count FROM applications WHERE user_id = ? AND status = ?',
      [userId, 'Rejected']
    );

    res.json({
      success: true,
      data: {
        total: total[0].count,
        offers: offers[0].count,
        interviews: interviews[0].count,
        rejections: rejections[0].count,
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

    const [result] = await pool.execute(
      'INSERT INTO applications (company, role, status, application_date, notes, user_id) VALUES (?, ?, ?, ?, ?, ?)',
      [company.trim(), role.trim(), appStatus, application_date, notes || null, req.user.id]
    );

    const [newApp] = await pool.execute(
      'SELECT * FROM applications WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ success: true, data: newApp[0] });
  } catch (error) {
    next(error);
  }
};

const updateApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [existing] = await pool.execute(
      'SELECT * FROM applications WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    const { company, role, status, application_date, notes } = req.body;

    const updatedCompany = company !== undefined ? company.trim() : existing[0].company;
    const updatedRole = role !== undefined ? role.trim() : existing[0].role;
    const updatedDate = application_date !== undefined ? application_date : existing[0].application_date;

    const validStatuses = ['Applied', 'OA', 'Interview', 'Rejected', 'Offer'];
    const updatedStatus = status !== undefined && validStatuses.includes(status)
      ? status
      : existing[0].status;
    const updatedNotes = notes !== undefined ? notes : existing[0].notes;

    await pool.execute(
      'UPDATE applications SET company = ?, role = ?, status = ?, application_date = ?, notes = ? WHERE id = ?',
      [updatedCompany, updatedRole, updatedStatus, updatedDate, updatedNotes, id]
    );

    const [updated] = await pool.execute('SELECT * FROM applications WHERE id = ?', [id]);

    res.json({ success: true, data: updated[0] });
  } catch (error) {
    next(error);
  }
};

const deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const [existing] = await pool.execute(
      'SELECT * FROM applications WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    await pool.execute('DELETE FROM applications WHERE id = ?', [id]);

    res.json({ success: true, message: 'Application deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getApplications, getStats, createApplication, updateApplication, deleteApplication };
