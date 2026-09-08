/* ============================================================
   API SERVICE LAYER
   ============================================================
   This is the ONE place the frontend talks to the backend.

   USE_MOCK = true  -> reads built-in demo data (data/mockChallenges.js), nothing leaves the browser
   USE_MOCK = false -> fetches real data from BASE_URL (your deployed backend)
   ============================================================ */

import { seedChallenges } from "../data/mockChallenges.js";

export const USE_MOCK = false;
export const BASE_URL = "https://jansetu-ai-backend-wz07.onrender.com"; // <-- change to your deployed backend's URL

let mockDB = seedChallenges();

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`API error ${res.status} on ${path}`);
  return res.json();
}

/* GET /challenges — returns the full list of challenges */
export async function getChallenges() {
  if (USE_MOCK) return Promise.resolve(mockDB);
  return request("/challenges");
}

/* POST /challenges — body: a new challenge object, returns the created challenge */
export async function submitChallenge(challenge) {
  if (USE_MOCK) {
    mockDB = [challenge, ...mockDB];
    return Promise.resolve(challenge);
  }
  return request("/challenges", { method: "POST", body: JSON.stringify(challenge) });
}

/* PUT /challenges/:id — body: the full updated challenge object */
export async function updateChallengeApi(updated) {
  if (USE_MOCK) {
    mockDB = mockDB.map((c) => (c.id === updated.id ? updated : c));
    return Promise.resolve(updated);
  }
  return request(`/challenges/${updated.id}`, { method: "PUT", body: JSON.stringify(updated) });
}

/* GET /notifications */
export async function getNotifications() {
  if (USE_MOCK) return Promise.resolve([]);
  return request("/notifications");
}
