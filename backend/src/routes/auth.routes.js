const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const auth = require('../controllers/auth.controller');
const { validate } = require('../middleware/validate.middleware');
const { body } = require('express-validator');

const sensitiveLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20
});

router.post(
  '/signup',
  sensitiveLimiter,
  validate([
    body('username').isLength({ min: 3 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ]),
  auth.signup
);

router.post(
  '/login',
  sensitiveLimiter,
  validate([
    body('emailOrUsername').notEmpty(),
    body('password').notEmpty()
  ]),
  auth.login
);

module.exports = router;

