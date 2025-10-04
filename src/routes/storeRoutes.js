// const express = require('express');
// const router = express.Router();
// const storeController = require('../controllers/storeControllers');

// const authenticate = require('../middleware/authMiddleware');
// const permit = require('../middleware/roleMiddleware').default;
// const validate = require('../middleware/validate');
// const { createStoreSchema } = require('../validators/storeValidators');

// router.post('/', authenticate, permit('SYSTEM_ADMIN'), validate(createStoreSchema), storeController.createStore);
// router.get('/', authenticate, storeController.listStores); // accessible to logged-in users
// router.get('/:id', authenticate, storeController.getStoreDetails);

// module.exports = router;



const express = require('express');
const router = express.Router();

const storeController = require('../controllers/storeControllers');
const authenticate = require('../middleware/authMiddleware');
// const permit = require('../middleware/roleMiddleware');
const validate = require('../middleware/validate');
const { createStoreSchema } = require('../validators/storeValidators');
const permit = require('../middleware/roleMiddleware');


router.post(
  '/',
  authenticate,
  permit('SYSTEM_ADMIN'),
  validate(createStoreSchema),
  storeController.createStore
);

router.get('/', authenticate, storeController.listStores);
router.get('/:id', authenticate, storeController.getStoreDetails);

// module.exports = router;
module.exports = permit;