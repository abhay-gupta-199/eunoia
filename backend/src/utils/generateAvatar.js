module.exports = function generateAvatar(seed) {
  const safe = encodeURIComponent(seed || "user");
  return `https://api.dicebear.com/8.x/miniavs/svg?seed=${safe}`;
};

