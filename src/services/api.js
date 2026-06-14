import axios from 'axios';
import { getAuth } from '@firebase/auth';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.recipemarket.app';

// ── Axios instance ─────────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach Firebase token to every request
api.interceptors.request.use(async (config) => {
  const user = getAuth().currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auto-retry on 401 (token refresh)
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      const user = getAuth().currentUser;
      if (user) {
        const token = await user.getIdToken(true); // force refresh
        error.config.headers.Authorization = `Bearer ${token}`;
        return api(error.config);
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth ───────────────────────────────────────────────────────────
export const authApi = {
  register:      (data) => api.post('/auth/register', data),
  getMe:         ()     => api.get('/auth/me'),
  updateProfile: (data) => api.patch('/auth/me', data),
};

// ── Recipes ────────────────────────────────────────────────────────
export const recipesApi = {
  list:   (params) => api.get('/recipes', { params }),
  get:    (id)     => api.get(`/recipes/${id}`),
  create: (data)   => api.post('/recipes', data),
  save:   (id)     => api.post(`/recipes/${id}/save`),
  rate:   (id, rating) => api.post(`/recipes/${id}/rate`, { rating }),
  saved:  ()       => api.get('/recipes/user/saved'),
  search: (q, filters) => api.get('/recipes', { params: { q, ...filters } }),
};

// ── Ingredient tracker ─────────────────────────────────────────────
export const ingredientsApi = {
  getLists:     ()         => api.get('/ingredients/lists'),
  getList:      (id)       => api.get(`/ingredients/lists/${id}`),
  createList:   (data)     => api.post('/ingredients/lists', data),
  addItem:      (listId, data) => api.post(`/ingredients/lists/${listId}/add`, data),
  checkItem:    (listId, itemId, checked) =>
    api.patch(`/ingredients/lists/${listId}/items/${itemId}`, { is_checked: checked }),

  // The main store search
  searchStores: (ingredients, lat, lng, radiusMiles = 10) =>
    api.post('/ingredients/search-stores', {
      ingredients,
      lat,
      lng,
      radius_miles: radiusMiles,
    }),
};

// ── Community threads ──────────────────────────────────────────────
export const communityApi = {
  getThreads:   (params)   => api.get('/community/threads', { params }),
  getThread:    (id)        => api.get(`/community/threads/${id}`),
  createThread: (data)      => api.post('/community/threads', data),
  reply:        (id, body)  => api.post(`/community/threads/${id}/reply`, { body }),
  likeThread:   (id)        => api.post(`/community/threads/${id}/like`),
  likeReply:    (replyId)   => api.post(`/community/replies/${replyId}/like`),
};

// ── Food posts (showcase) ──────────────────────────────────────────
export const showcaseApi = {
  list:   (params) => api.get('/showcase/posts', { params }),
  create: (data)   => api.post('/showcase/posts', data),
  rate:   (id, rating) => api.post(`/showcase/posts/${id}/rate`, { rating }),
  like:   (id)     => api.post(`/showcase/posts/${id}/like`),
};

// ── Users / follows ────────────────────────────────────────────────
export const usersApi = {
  getProfile:   (id)  => api.get(`/users/${id}`),
  follow:       (id)  => api.post(`/users/${id}/follow`),
  unfollow:     (id)  => api.delete(`/users/${id}/follow`),
  getFollowers: (id)  => api.get(`/users/${id}/followers`),
  getFollowing: (id)  => api.get(`/users/${id}/following`),
};

// ── Notifications ──────────────────────────────────────────────────
export const notificationsApi = {
  list:    (params) => api.get('/notifications', { params }),
  markRead: (ids)   => api.patch('/notifications/read', { ids }),
  markAllRead: ()   => api.patch('/notifications/read'),
};

// ── Analytics (dashboard) ─────────────────────────────────────────
export const analyticsApi = {
  getOverview:  (range) => api.get('/analytics/overview', { params: { range } }),
  getTopPages:  (range) => api.get('/analytics/top-pages', { params: { range } }),
  getLiveCount: ()      => api.get('/analytics/live'),
};

// ── Purchases ─────────────────────────────────────────────────────
export const purchasesApi = {
  createCheckout: () => api.post('/purchases/checkout'),
  getStatus:      () => api.get('/purchases/status'),
};

export default api;
