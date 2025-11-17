const express = require('express');
const router = express.Router();
const users = require('../controllers/users.controller');
const follow = require('../controllers/follow.controller');
const auth = require('../middleware/auth.middleware');

// public
router.get('/:id', users.getUser);

// protected (user authenticated)
router.patch('/:id', auth, users.updateUser);
router.delete('/:id', auth, users.deleteUser);

router.post('/:id/follow', auth, follow.follow);
router.post('/:id/unfollow', auth, follow.unfollow);

module.exports = router;

