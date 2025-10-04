// const express = require('express');
// const router = express.Router();
// const ratingController = require('../controllers/ratingController');
// const authenticate = require('../middleware/authMiddleware');
// const validate = require('../middleware/validate');
// const { ratingSchema } = require('../validators/ratingValidators');

// router.post('/', authenticate, validate(ratingSchema), ratingController.submitOrUpdateRating);
// router.get('/store/:storeId', authenticate, ratingController.getRatingsForStore);
// router.get('/store/:storeId/users', authenticate, ratingController.getUsersWhoRatedMyStore); // owners/admin can use
// module.exports = router;



const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingControllers'); // Controller for ratings
const authenticate = require('../middleware/authMiddleware'); // JWT Auth middleware
const validate = require('../middleware/validate'); // Validation middleware
const { ratingSchema } = require('../validators/ratingValidators'); // Joi schema

// Submit or update a rating (Normal User)
router.post(
  '/', 
  authenticate, 
  validate(ratingSchema), 
  ratingController.submitOrUpdateRating
);

// Get all ratings for a specific store
router.get(
  '/store/:storeId', 
  authenticate, 
  ratingController.getRatingsForStore
);

// Get all users who rated a store (Store Owner/Admin)
router.get(
  '/store/:storeId/users', 
  authenticate, 
  ratingController.getUsersWhoRatedMyStore
);

module.exports = router;
