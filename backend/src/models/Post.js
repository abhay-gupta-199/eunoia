// src/models/Post.js
const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema(
  {
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    authorName: { type: String, required: true },
    authorAvatar: { type: String, default: "" },

    title: { type: String, required: true },
    content: { type: String, required: true }, // sanitized HTML

    tags: { type: [String], default: [] },
    emotions: { type: [String], default: [] },

    likes: { type: Number, default: 0 },
    likedBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
      default: [],
    },

    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", PostSchema);
