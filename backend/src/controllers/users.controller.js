const mongoose = require('mongoose');
const User = require('../models/User');
const Post = require('../models/Post');

exports.getUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "User not found" });
    }

    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Ensure all fields have safe defaults
    const safeUser = {
      ...user.toObject(),
      following: Array.isArray(user.following) ? user.following : [],
      followers: Array.isArray(user.followers) ? user.followers : [],
      bio: user.bio || "",
      avatar: user.avatar || "",
      id: user._id.toString()
    };

    res.json(safeUser);
  } catch (err) {
    console.error("GET USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    if (!req.user || !req.user._id || req.user._id.toString() !== id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updates = {};
    if (req.body.username !== undefined) updates.username = req.body.username;
    if (req.body.bio !== undefined) updates.bio = req.body.bio || "";
    if (req.body.avatar !== undefined) updates.avatar = req.body.avatar || "";

    const user = await User.findByIdAndUpdate(
      id,
      updates,
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Ensure all fields have safe defaults
    const safeUser = {
      ...user.toObject(),
      following: Array.isArray(user.following) ? user.following : [],
      followers: Array.isArray(user.followers) ? user.followers : [],
      bio: user.bio || "",
      avatar: user.avatar || "",
      id: user._id.toString()
    };

    res.json(safeUser);
  } catch (err) {
    console.error("UPDATE USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    if (!req.user || !req.user._id || req.user._id.toString() !== id) {
      return res.status(403).json({ error: "Forbidden" });
    }

    // Validate authorId before deleting posts
    if (mongoose.Types.ObjectId.isValid(id)) {
      await Post.deleteMany({ authorId: id });
    }
    
    await User.findByIdAndDelete(id);

    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE USER ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

