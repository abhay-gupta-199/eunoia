const mongoose = require('mongoose');
const Post = require('../models/Post');
const sanitize = require('../utils/sanitize');

// CREATE POST
exports.createPost = async (req, res) => {
  const { title, content, tags = [], emotions = [] } = req.body;

  if (!title || !content)
    return res.status(400).json({ error: "Title and content required" });

  try {
    // Validate authorId
    if (!req.user || !req.user._id || !mongoose.Types.ObjectId.isValid(req.user._id)) {
      return res.status(401).json({ error: "Invalid user" });
    }

    const safeContent = sanitize(content);

    const post = await Post.create({
      authorId: req.user._id,
      authorName: req.user.username || "",
      authorAvatar: req.user.avatar || "",
      title: title.trim(),
      content: safeContent,
      tags: Array.isArray(tags) ? tags : [],
      emotions: Array.isArray(emotions) ? emotions : []
    });

    // Return safe response with postId for frontend navigation
    res.json({
      ...post.toObject(),
      postId: post._id,
      id: post._id.toString()
    });
  } catch (err) {
    console.error("CREATE POST ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// QUERY BUILDER
function buildQuery(q) {
  const query = {};
  if (q.tag) query.tags = q.tag;
  if (q.emotion) query.emotions = q.emotion;
  if (q.search) {
    const s = new RegExp(q.search, "i");
    query.$or = [{ title: s }, { content: s }, { tags: s }];
  }
  return query;
}

// GET ALL POSTS
exports.getPosts = async (req, res) => {
  const q = req.query;
  const page = Math.max(Number(q.page) || 1, 1);
  const limit = Math.min(Number(q.limit) || 10, 50);
  const skip = (page - 1) * limit;

  try {
    const query = buildQuery(q);
    const total = await Post.countDocuments(query);
    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Ensure all posts have safe defaults
    const safePosts = posts.map(post => ({
      ...post.toObject(),
      tags: post.tags || [],
      emotions: post.emotions || [],
      likedBy: post.likedBy || [],
      likes: post.likes || 0,
      commentsCount: post.commentsCount || 0,
      authorAvatar: post.authorAvatar || "",
      id: post._id.toString()
    }));

    res.json({ posts: safePosts, total, page, limit });
  } catch (err) {
    console.error("GET POSTS ERROR:", err);
    res.json({ posts: [], total: 0, page, limit });
  }
};

// GET POST BY ID
exports.getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Post not found" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Ensure all fields have safe defaults
    const safePost = {
      ...post.toObject(),
      tags: post.tags || [],
      emotions: post.emotions || [],
      likedBy: post.likedBy || [],
      likes: post.likes || 0,
      commentsCount: post.commentsCount || 0,
      authorAvatar: post.authorAvatar || "",
      id: post._id.toString()
    };

    res.json(safePost);
  } catch (err) {
    console.error("GET POST BY ID ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET POSTS BY USER
exports.getPostsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Validate ObjectId
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.json([]);
    }

    const posts = await Post.find({ authorId: userId })
      .sort({ createdAt: -1 });

    // Ensure all posts have safe defaults
    const safePosts = posts.map(post => ({
      ...post.toObject(),
      tags: post.tags || [],
      emotions: post.emotions || [],
      likedBy: post.likedBy || [],
      likes: post.likes || 0,
      commentsCount: post.commentsCount || 0,
      authorAvatar: post.authorAvatar || "",
      id: post._id.toString()
    }));

    res.json(safePosts);
  } catch (err) {
    console.error("GET USER POSTS ERROR:", err);
    // Return empty array instead of error to prevent frontend crashes
    res.json([]);
  }
};

// FOLLOWING FEED
exports.getFollowingPosts = async (req, res) => {
  try {
    const following = Array.isArray(req.user.following) ? req.user.following : [];
    
    // Filter out invalid ObjectIds
    const validFollowing = following.filter(id => 
      id && mongoose.Types.ObjectId.isValid(id)
    );

    if (validFollowing.length === 0) {
      return res.json({ posts: [] });
    }

    const posts = await Post.find({ authorId: { $in: validFollowing } })
      .sort({ createdAt: -1 })
      .limit(50);

    // Ensure all posts have safe defaults
    const safePosts = posts.map(post => ({
      ...post.toObject(),
      tags: post.tags || [],
      emotions: post.emotions || [],
      likedBy: post.likedBy || [],
      likes: post.likes || 0,
      commentsCount: post.commentsCount || 0,
      authorAvatar: post.authorAvatar || "",
      id: post._id.toString()
    }));

    res.json({ posts: safePosts });
  } catch (err) {
    console.error("FOLLOWING FEED ERROR:", err);
    res.json({ posts: [] });
  }
};

// LIKE / UNLIKE POST
exports.toggleLike = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Post not found" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    // Ensure likedBy is an array
    if (!Array.isArray(post.likedBy)) {
      post.likedBy = [];
    }

    const userId = req.user._id.toString();
    const index = post.likedBy.findIndex(id => id && id.toString() === userId);

    if (index >= 0) {
      post.likedBy.splice(index, 1);
      post.likes = Math.max(0, (post.likes || 0) - 1);
    } else {
      post.likedBy.push(req.user._id);
      post.likes = (post.likes || 0) + 1;
    }

    await post.save();
    res.json({ likes: post.likes || 0 });
  } catch (err) {
    console.error("LIKE ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// DELETE POST (AUTHOR ONLY)
exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Post not found" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    if (!post.authorId || post.authorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await post.deleteOne();
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

