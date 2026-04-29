// ─────────────────────────────────────────────────────────────
// Bloom Admin — Bubble API layer
// All data calls go through these functions.
// Replace NEXT_PUBLIC_BUBBLE_BASE_URL in .env.local
// ─────────────────────────────────────────────────────────────

const BASE = process.env.NEXT_PUBLIC_BUBBLE_BASE_URL ?? "";
const ADMIN_TOKEN_KEY = "bloom_admin_token";

// ── Token helpers ─────────────────────────────────────────────
export function saveToken(token: string) {
  if (typeof window !== "undefined")
    localStorage.setItem(ADMIN_TOKEN_KEY, token);
}
export function getToken(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(ADMIN_TOKEN_KEY) ?? "";
}
export function clearToken() {
  if (typeof window !== "undefined") localStorage.removeItem(ADMIN_TOKEN_KEY);
}

function h(token?: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token ?? getToken()}`,
  };
}

function c(
  arr: {
    key: string;
    constraint_type: string;
    value: string | number | boolean;
  }[],
) {
  return encodeURIComponent(JSON.stringify(arr));
}

// ── AUTH ─────────────────────────────────────────────────────
// POST /wf/admin_login → { token, user_id }
export async function adminLogin(email: string, password: string) {
  const res = await fetch(`${BASE}/wf/admin_login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

// ── USERS ────────────────────────────────────────────────────
// GET /obj/user?limit=100&sort_field=Created Date&descending=true
export async function fetchUsers(limit = 100) {
  const res = await fetch(`${BASE}/get_users`, { headers: h() });
  const d = await res.json();
  return d.response?.results ?? [];
}

// GET /obj/user/:id
export async function fetchUser(id: string) {
  const res = await fetch(`${BASE}/obj/user/${id}`, { headers: h() });
  const d = await res.json();
  return d.response;
}

// PATCH /obj/user/:id — suspend, reinstate, change status
export async function updateUser(id: string, data: Record<string, unknown>) {
  const res = await fetch(`${BASE}/obj/user/${id}`, {
    method: "PATCH",
    headers: h(),
    body: JSON.stringify(data),
  });
  return res.json();
}

// GET /obj/user count by journey_type
export async function countByStage(stage: string): Promise<number> {
  const res = await fetch(`${BASE}/get_user_count_by_stage?stage=${stage}`, {
    headers: h(),
  });
  const d = await res.json();
  return d.response?.count ?? 0;
}

// GET /obj/user total count
export async function countUsers(): Promise<number> {
  const res = await fetch(`${BASE}/get_user_count`, { headers: h() });
  const d = await res.json();
  return d.response?.count ?? 0;
}

// ── PROTOCOLS ────────────────────────────────────────────────
// GET /obj/protocol?sort_field=Created Date&descending=true&limit=200
export async function fetchProtocols(limit = 200) {
  const res = await fetch(
    `${BASE}/obj/protocol?sort_field=Created%20Date&descending=true&limit=${limit}`,
    { headers: h() },
  );
  const d = await res.json();
  return d.response?.results ?? [];
}

// GET /obj/protocol count today
export async function countTodayProtocols(): Promise<number> {
  const res = await fetch(`${BASE}/get_todays_protocol_count`, {
    headers: h(),
  });
  const d = await res.json();
  return d.response?.count ?? 0;
}

// POST /wf/recalibrate — trigger AI recalibration for a user
export async function recalibrateUser(userId: string) {
  const res = await fetch(`${BASE}/wf/recalibrate`, {
    method: "POST",
    headers: h(),
    body: JSON.stringify({ calling_user: userId }),
  });
  return res.json();
}

// ── COMMUNITY ────────────────────────────────────────────────
// GET /obj/group
export async function fetchGroups() {
  const res = await fetch(`${BASE}/getAllGroups`, { headers: h() });
  const d = await res.json();
  return d.response?.results ?? [];
}

// GET /obj/post?sort_field=Created Date&descending=true&limit=50
export async function fetchPosts() {
  const res = await fetch(`${BASE}/get_all_posts`, { headers: h() });
  const d = await res.json();
  return d.response?.results ?? [];
}

// PATCH /obj/post/:id — hide or unhide post
export async function moderatePost(
  postId: string,
  data: { hidden?: boolean; flagged?: boolean },
) {
  const res = await fetch(`${BASE}/obj/post/${postId}`, {
    method: "PATCH",
    headers: h(),
    body: JSON.stringify(data),
  });
  return res.json();
}

// DELETE /obj/post/:id
export async function deletePost(postId: string) {
  const res = await fetch(`${BASE}/obj/post/${postId}`, {
    method: "DELETE",
    headers: h(),
  });
  return res.json();
}

// GET /obj/movement?limit=200
export async function fetchMovement() {
  const res = await fetch(`${BASE}/get_all_movements`, { headers: h() });
  const d = await res.json();
  return d.response?.results ?? [];
}

// GET /obj/meal?limit=200
export async function fetchMeals() {
  const res = await fetch(`${BASE}/get_all_meals`, { headers: h() });
  const d = await res.json();
  return d.response?.results ?? [];
}
