const express = require('express');
const router = express.Router();
const {
  getRunningSessions,
  getRunningSessionById,
  createRunningSession,
  updateRunningSession,
  deleteRunningSession,
  getRunningByDate,
  getRunningByType,
  getRunningSummary,
  getRunningAnalytics,
  getRunningRecommendations
} = require('../controllers/runningController');
const { protect } = require('../middleware/auth');

router.use(protect);

// User routes
router.get('/', getRunningSessions);
router.get('/today/:userId', getRunningByDate);
router.get('/type/:type', getRunningByType);
router.get('/summary', getRunningSummary);
router.get('/analytics', getRunningAnalytics);
router.get('/recommendations', getRunningRecommendations);
router.get('/:id', getRunningSessionById);
router.post('/', createRunningSession);
router.put('/:id', updateRunningSession);
router.delete('/:id', deleteRunningSession);

module.exports = router;