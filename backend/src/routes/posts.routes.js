const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const posts = require('../controllers/posts.controller');
const auth = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');
const { body } = require('express-validator');

const sensitiveLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20
});

// public routes
router.get('/', posts.getPosts);
router.get('/:id', posts.getPostById);
router.get('/user/:userId', posts.getPostsByUser);

// protected routes
router.post(
  '/',
  sensitiveLimiter,
  auth,
  validate([
    body('title').notEmpty(),
    body('content').notEmpty()
  ]),
  posts.createPost
);
router.get('/following/feed', auth, posts.getFollowingPosts);
router.post('/:id/like', sensitiveLimiter, auth, posts.toggleLike);
router.delete('/:id', sensitiveLimiter, auth, posts.deletePost);

module.exports = router;

