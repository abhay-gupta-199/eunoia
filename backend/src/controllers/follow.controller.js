const mongoose = require('mongoose');
const User = require('../models/User');

exports.follow = async (req, res) => {
  try {
    const { id: targetId } = req.params;

    // Validate ObjectId
    if (!targetId || !mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({ error: "User not found" });
    }

    // Validate user
    if (!req.user || !req.user._id || !mongoose.Types.ObjectId.isValid(req.user._id)) {
      return res.status(401).json({ error: "Invalid user" });
    }

    if (req.user._id.toString() === targetId) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    const me = await User.findById(req.user._id);
    const target = await User.findById(targetId);

    if (!me || !target) {
      return res.status(404).json({ error: "User not found" });
    }

    // Ensure arrays exist
    if (!Array.isArray(me.following)) {
      me.following = [];
    }
    if (!Array.isArray(target.followers)) {
      target.followers = [];
    }

    // Check if already following
    const isFollowing = me.following.some(id => id && id.toString() === targetId);
    
    if (!isFollowing) {
      me.following.push(target._id);
      target.followers.push(me._id);
      await me.save();
      await target.save();
    }

    res.json({
      followingCount: me.following.length,
      followersCount: target.followers.length
    });
  } catch (err) {
    console.error("FOLLOW ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.unfollow = async (req, res) => {
  try {
    const { id: targetId } = req.params;

    // Validate ObjectId
    if (!targetId || !mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({ error: "User not found" });
    }

    // Validate user
    if (!req.user || !req.user._id || !mongoose.Types.ObjectId.isValid(req.user._id)) {
      return res.status(401).json({ error: "Invalid user" });
    }

    const me = await User.findById(req.user._id);
    const target = await User.findById(targetId);

    if (!me || !target) {
      return res.status(404).json({ error: "User not found" });
    }

    // Ensure arrays exist
    if (!Array.isArray(me.following)) {
      me.following = [];
    }
    if (!Array.isArray(target.followers)) {
      target.followers = [];
    }

    const myIdStr = me._id.toString();
    const targetIdStr = targetId;

    me.following = me.following.filter(id => id && id.toString() !== targetIdStr);
    target.followers = target.followers.filter(id => id && id.toString() !== myIdStr);

    await me.save();
    await target.save();

    res.json({
      followingCount: me.following.length,
      followersCount: target.followers.length
    });
  } catch (err) {
    console.error("UNFOLLOW ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

