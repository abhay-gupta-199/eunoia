const mongoose = require('mongoose');

const ReplySchema = new mongoose.Schema({
  authorId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  authorName:   { type: String, default: "" },
  authorAvatar: { type: String, default: "" },
  content:      { type: String, default: "" },
  likes:        { type: Number, default: 0 },
  createdAt:    { type: Date, default: Date.now }
});

const CommentSchema = new mongoose.Schema({
  postId:       { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },

  authorId:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  authorName:   { type: String, default: "" },
  authorAvatar: { type: String, default: "" },

  content:   { type: String, default: "" },
  likes:     { type: Number, default: 0 },

  replies:   { type: [ReplySchema], default: [] },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Comment', CommentSchema);

