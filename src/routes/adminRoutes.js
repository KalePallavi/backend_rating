const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminControllers');
const authenticate = require('../middleware/authMiddleware');
const permit = require('../middleware/roleMiddleware'); // ✅ This will now be a function

router.get('/dashboard', authenticate, permit('SYSTEM_ADMIN'), adminController.dashboard);

module.exports = router;

