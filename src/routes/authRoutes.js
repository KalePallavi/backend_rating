const express = require('express');
const router = express.Router();
// src/routes/authRoutes.js
const authController = require('../controllers/authControllers');

const validate = require('../middleware/validate');
const { signupSchema, loginSchema } = require('../validators/authValidators');

router.post('/signup', validate(signupSchema), authController.signup);
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
