const router = require('express').Router();
const protect = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');
const c = require('../controllers/dashboardController');
router.get('/admin', protect, adminOnly, c.adminDashboard);
router.get('/student', protect, c.studentDashboard);
module.exports = router;
