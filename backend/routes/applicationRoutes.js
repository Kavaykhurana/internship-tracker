const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getApplications,
  getStats,
  createApplication,
  updateApplication,
  deleteApplication,
} = require('../controllers/applicationController');

router.use(authMiddleware);

router.get('/', getApplications);
router.get('/stats', getStats);
router.post('/', createApplication);
router.put('/:id', updateApplication);
router.delete('/:id', deleteApplication);

module.exports = router;
