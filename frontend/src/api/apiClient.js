const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  let data = null;

  try {
    data = await res.json();
  } catch {}

  if (!res.ok) {
    throw { status: res.status, data };
  }

  return data;
}

function authHeader() {
  const token = localStorage.getItem("eunoia_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

/* AUTH ----------------------------------------------------- */

export async function signup({ username, email, password }) {
  return request("/api/auth/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, email, password }),
  });
}

export async function login({ emailOrUsername, password }) {
  return request("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ emailOrUsername, password }),
  });
}

/* POSTS ----------------------------------------------------- */

export async function getPosts(filters = {}) {
  const q = new URLSearchParams();
  if (filters.search) q.set("search", filters.search);
  if (filters.tag) q.set("tag", filters.tag);
  if (filters.emotion) q.set("emotion", filters.emotion);
  if (filters.page) q.set("page", filters.page);
  if (filters.limit) q.set("limit", filters.limit);

  const result = await request(`/api/posts?${q.toString()}`);
  return result.posts;
}

export async function getPostById(id) {
  return request(`/api/posts/${id}`);
}

export async function getUserPosts(userId) {
  return request(`/api/posts/user/${userId}`);
}

export async function createPost({ title, content, tags = [], emotions = [] }) {
  return request("/api/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify({ title, content, tags, emotions }),
  });
}

export async function likePost(id) {
  return request(`/api/posts/${id}/like`, {
    method: "POST",
    headers: { ...authHeader() },
  });
}

export async function deletePost(id) {
  return request(`/api/posts/${id}`, {
    method: "DELETE",
    headers: { ...authHeader() },
  });
}

/* COMMENTS -------------------------------------------------- */

export async function getCommentsByPost(postId) {
  return request(`/api/posts/${postId}/comments`);
}

export async function addComment(postId, content) {
  return request(`/api/posts/${postId}/comments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify({ content }),
  });
}

export async function replyToComment(commentId, content) {
  return request(`/api/comments/${commentId}/reply`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify({ content }),
  });
}

export async function likeComment(commentId) {
  return request(`/api/comments/${commentId}/like`, {
    method: "POST",
    headers: { ...authHeader() },
  });
}

/* USERS ----------------------------------------------------- */

export async function getUser(id) {
  return request(`/api/users/${id}`);
}

export async function updateUser(id, updates) {
  return request(`/api/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
    },
    body: JSON.stringify(updates),
  });
}

export async function deleteUser(id) {
  return request(`/api/users/${id}`, {
    method: "DELETE",
    headers: { ...authHeader() },
  });
}

export async function followUser(id) {
  return request(`/api/users/${id}/follow`, {
    method: "POST",
    headers: { ...authHeader() },
  });
}

export async function unfollowUser(id) {
  return request(`/api/users/${id}/unfollow`, {
    method: "POST",
    headers: { ...authHeader() },
  });
}
