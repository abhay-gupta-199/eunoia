const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const sanitize = require('../utils/sanitize');

// GET COMMENTS FOR A POST
exports.getCommentsByPost = async (req, res) => {
  try {
    const { postId } = req.params;
    
    // Validate ObjectId
    if (!postId || !mongoose.Types.ObjectId.isValid(postId)) {
      return res.json([]);
    }

    const comments = await Comment.find({ postId })
      .sort({ createdAt: -1 });

    // Ensure all comments have safe defaults
    const safeComments = comments.map(comment => ({
      ...comment.toObject(),
      replies: comment.replies || [],
      likes: comment.likes || 0,
      content: comment.content || "",
      authorName: comment.authorName || "",
      authorAvatar: comment.authorAvatar || "",
      id: comment._id.toString()
    }));

    res.json(safeComments);
  } catch (err) {
    console.error("GET COMMENTS ERROR:", err);
    res.json([]);
  }
};

// ADD COMMENT
exports.addComment = async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Content required" });

  try {
    const { postId } = req.params;
    
    // Validate ObjectId
    if (!postId || !mongoose.Types.ObjectId.isValid(postId)) {
      return res.status(400).json({ error: "Post not found" });
    }

    // Validate user
    if (!req.user || !req.user._id || !mongoose.Types.ObjectId.isValid(req.user._id)) {
      return res.status(401).json({ error: "Invalid user" });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    const safe = sanitize(content);

    const comment = await Comment.create({
      postId,
      authorId: req.user._id,
      authorName: req.user.username || "",
      authorAvatar: req.user.avatar || "",
      content: safe
    });

    // increment comment count on post
    post.commentsCount = (post.commentsCount || 0) + 1;
    await post.save();

    // Return safe comment with all defaults
    const safeComment = {
      ...comment.toObject(),
      replies: comment.replies || [],
      likes: comment.likes || 0,
      id: comment._id.toString()
    };

    res.json(safeComment);
  } catch (err) {
    console.error("ADD COMMENT ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ADD REPLY TO A COMMENT
exports.replyToComment = async (req, res) => {
  const { content } = req.body;
  if (!content) return res.status(400).json({ error: "Content required" });

  try {
    const { commentId } = req.params;
    
    // Validate ObjectId
    if (!commentId || !mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ error: "Comment not found" });
    }

    // Validate user
    if (!req.user || !req.user._id || !mongoose.Types.ObjectId.isValid(req.user._id)) {
      return res.status(401).json({ error: "Invalid user" });
    }

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    // Ensure replies is an array
    if (!Array.isArray(comment.replies)) {
      comment.replies = [];
    }

    const reply = {
      authorId: req.user._id,
      authorName: req.user.username || "",
      authorAvatar: req.user.avatar || "",
      content: sanitize(content),
      likes: 0,
      createdAt: new Date()
    };

    comment.replies.push(reply);
    await comment.save();

    // Return safe comment
    const safeComment = {
      ...comment.toObject(),
      replies: comment.replies || [],
      likes: comment.likes || 0,
      id: comment._id.toString()
    };

    res.json(safeComment);
  } catch (err) {
    console.error("REPLY ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// LIKE COMMENT
exports.likeComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    
    // Validate ObjectId
    if (!commentId || !mongoose.Types.ObjectId.isValid(commentId)) {
      return res.status(400).json({ error: "Comment not found" });
    }

    const comment = await Comment.findById(commentId);
    if (!comment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    comment.likes = (comment.likes || 0) + 1;
    await comment.save();

    res.json({ likes: comment.likes || 0 });
  } catch (err) {
    console.error("LIKE COMMENT ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

