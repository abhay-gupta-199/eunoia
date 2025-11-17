const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const generateAvatar = require('../utils/generateAvatar');

const SALT_ROUNDS = 10;

function createToken(id) {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

exports.signup = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password)
    return res.status(400).json({ error: "All fields required" });

  try {
    const exists = await User.findOne({ 
      $or: [{ username }, { email }] 
    });

    if (exists) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      username,
      email,
      password: hashed,
      avatar: generateAvatar(username),
      following: [],
      followers: [],
      bio: ""
    });

    const token = createToken(user._id);

    const clean = user.toObject();
    delete clean.password;

    // Ensure all fields have safe defaults
    const safeUser = {
      ...clean,
      following: Array.isArray(user.following) ? user.following : [],
      followers: Array.isArray(user.followers) ? user.followers : [],
      bio: user.bio || "",
      avatar: user.avatar || "",
      id: user._id.toString()
    };

    res.json({ user: safeUser, token });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.login = async (req, res) => {
  const { emailOrUsername, password } = req.body;

  if (!emailOrUsername || !password)
    return res.status(400).json({ error: "All fields required" });

  try {
    const user = await User.findOne({
      $or: [
        { email: emailOrUsername },
        { username: emailOrUsername }
      ]
    });

    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ error: "Invalid credentials" });

    const token = createToken(user._id);

    const clean = user.toObject();
    delete clean.password;

    // Ensure all fields have safe defaults
    const safeUser = {
      ...clean,
      following: Array.isArray(user.following) ? user.following : [],
      followers: Array.isArray(user.followers) ? user.followers : [],
      bio: user.bio || "",
      avatar: user.avatar || "",
      id: user._id.toString()
    };

    res.json({ user: safeUser, token });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ error: "Server error" });
  }
};

