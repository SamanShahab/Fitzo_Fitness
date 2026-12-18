const express = require('express');
const router = express.Router();
const {
  createMeal,
  getMeals,
  getMealById,
  updateMeal,
  deleteMeal,
  getMealsByDate,
  getMealsByType,
  getMealsSummary,
  getMealsAnalytics
} = require('../controllers/mealController');
const { protect } = require('../middleware/auth');

router.use(protect);

// User routes
router.post('/', createMeal);
router.get('/', getMeals);
router.get('/today/:userId', getMealsByDate);
router.get('/type/:type', getMealsByType);
router.get('/summary', getMealsSummary);
router.get('/analytics', getMealsAnalytics);
router.get('/:id', getMealById);
router.put('/:id', updateMeal);
router.delete('/:id', deleteMeal);

module.exports = router;