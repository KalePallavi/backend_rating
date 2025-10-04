// const express = require('express');
// const router = express.Router();
// const adminController = require('../controllers/adminControllers');
// const authenticate = require('../middleware/authMiddleware');
// const permit = require('../middleware/roleMiddleware').default;
// const validate = require('../middleware/validate');
// const { createStoreSchema } = require('../validators/storeValidators'); // optional reuse
// // Admin-only routes:
// router.get('/dashboard', authenticate, permit('SYSTEM_ADMIN'), adminController.dashboard);
// router.post('/users', authenticate, permit('SYSTEM_ADMIN'), adminController.createUser);
// router.get('/users', authenticate, permit('SYSTEM_ADMIN'), adminController.listUsers);
// router.get('/users/:id', authenticate, permit('SYSTEM_ADMIN'), adminController.getUserDetails);

// module.exports = router;



const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminControllers');
const authenticate = require('../middleware/authMiddleware');
const permit = require('../middleware/roleMiddleware'); // ✅ This will now be a function

router.get('/dashboard', authenticate, permit('SYSTEM_ADMIN'), adminController.dashboard);

module.exports = router;

