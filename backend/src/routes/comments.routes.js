const express = require('express');
const router = express.Router();
const comments = require('../controllers/comments.controller');
const auth = require('../middleware/auth.middleware');

// public
router.get('/posts/:postId/comments', comments.getCommentsByPost);

// protected
router.post('/posts/:postId/comments', auth, comments.addComment);
router.post('/comments/:commentId/reply', auth, comments.replyToComment);
router.post('/comments/:commentId/like', auth, comments.likeComment);

module.exports = router;

