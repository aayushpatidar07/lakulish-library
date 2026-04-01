/**
 * API service with local mock fallback.
 *
 * Default behavior: frontend-only mock mode using localStorage.
 * Set REACT_APP_USE_MOCK=false to prefer backend APIs.
 */

import Cookies from 'js-cookie';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const USE_MOCK_ONLY = process.env.REACT_APP_USE_MOCK !== 'false';

const STORAGE_KEYS = {
  users: 'lakulish_users',
  subscriptions: 'lakulish_subscriptions',
  devices: 'lakulish_devices',
  payments: 'lakulish_payments',
  chatHistory: 'lakulish_chat_history',
  currentUserId: 'lakulish_current_user_id'
};

const DAY_MS = 24 * 60 * 60 * 1000;

const DEFAULT_PLANS = [
  {
    id: 1,
    name: 'Basic',
    description: 'Ideal for regular learners with full-day study access.',
    price: 299,
    duration_days: 30,
    features: [
      'Comfortable desk seating',
      'Air conditioned study floor',
      'Silent reading zone',
      'Renewal reminder alerts'
    ]
  },
  {
    id: 2,
    name: 'Premium',
    description: 'Full smart access with IoT controls and priority seating.',
    price: 699,
    duration_days: 30,
    features: [
      'Everything in Basic',
      'Smart fan and light controls',
      'Priority seat recommendation',
      '24/7 access window',
      'Faster support and reminders'
    ]
  }
];

const DEFAULT_FACILITIES = [
  {
    id: 1,
    name: 'Silent Study Zone',
    description: 'Noise-controlled cabins for deep focus sessions.',
    icon: '📚',
    availability: 88
  },
  {
    id: 2,
    name: 'Premium AC Hall',
    description: 'Climate-controlled hall designed for long study hours.',
    icon: '❄️',
    availability: 92
  },
  {
    id: 3,
    name: 'Ergonomic Seating',
    description: 'Comfortable chairs and wide desks with charging points.',
    icon: '🪑',
    availability: 81
  },
  {
    id: 4,
    name: 'Adaptive Lighting',
    description: 'Warm and cool lighting zones for every study style.',
    icon: '💡',
    availability: 95
  }
];

const DEFAULT_DEVICES = [
  {
    id: 1,
    device_name: 'Main Hall Light',
    device_type: 'light',
    status: 'on',
    value: 75,
    last_updated: new Date().toISOString()
  },
  {
    id: 2,
    device_name: 'Reading Zone Fan',
    device_type: 'fan',
    status: 'on',
    value: 2,
    last_updated: new Date().toISOString()
  }
];

const DEFAULT_USERS = [
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    full_name: 'Lakulish Admin',
    phone: '+91-9000000001',
    role: 'admin',
    is_active: true,
    created_at: new Date().toISOString()
  },
  {
    id: 2,
    username: 'demo',
    email: 'demo@example.com',
    password: 'demo123',
    full_name: 'Demo User',
    phone: '+91-9000000002',
    role: 'user',
    is_active: true,
    created_at: new Date().toISOString()
  }
];

const clone = (value) => JSON.parse(JSON.stringify(value));

const readJson = (key, fallbackValue) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return clone(fallbackValue);
    }
    return JSON.parse(raw);
  } catch (error) {
    return clone(fallbackValue);
  }
};

const writeJson = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

const nextId = (list) => {
  if (!list.length) {
    return 1;
  }
  return Math.max(...list.map((item) => item.id)) + 1;
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sanitizeUser = (user) => {
  const { password, ...safeUser } = user;
  return safeUser;
};

const createToken = (userId) => `mock-token-${userId}-${Date.now()}`;

const emitAuthChanged = () => {
  window.dispatchEvent(new Event('auth-changed'));
};

const initializeMockData = () => {
  if (!localStorage.getItem(STORAGE_KEYS.users)) {
    writeJson(STORAGE_KEYS.users, DEFAULT_USERS);
  }

  if (!localStorage.getItem(STORAGE_KEYS.subscriptions)) {
    const start = new Date();
    const end = new Date(start.getTime() + 21 * DAY_MS);
    writeJson(STORAGE_KEYS.subscriptions, [
      {
        id: 1,
        user_id: 1,
        plan_id: 2,
        status: 'active',
        start_date: start.toISOString(),
        end_date: end.toISOString(),
        last_payment_date: start.toISOString()
      }
    ]);
  }

  if (!localStorage.getItem(STORAGE_KEYS.devices)) {
    writeJson(STORAGE_KEYS.devices, DEFAULT_DEVICES);
  }

  if (!localStorage.getItem(STORAGE_KEYS.payments)) {
    writeJson(STORAGE_KEYS.payments, []);
  }

  if (!localStorage.getItem(STORAGE_KEYS.chatHistory)) {
    writeJson(STORAGE_KEYS.chatHistory, []);
  }
};

initializeMockData();

const getCurrentUser = () => {
  const currentUserId = Number(localStorage.getItem(STORAGE_KEYS.currentUserId));
  if (!currentUserId) {
    return null;
  }

  const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
  return users.find((user) => user.id === currentUserId) || null;
};

const getCurrentSubscription = (userId) => {
  const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);

  const userSubscriptions = subscriptions
    .filter((subscription) => subscription.user_id === userId && subscription.status !== 'cancelled')
    .sort((a, b) => new Date(b.end_date) - new Date(a.end_date));

  if (!userSubscriptions.length) {
    return null;
  }

  const activeSubscription = userSubscriptions.find((subscription) => {
    return subscription.status === 'active' && new Date(subscription.end_date) >= new Date();
  });

  const selectedSubscription = activeSubscription || userSubscriptions[0];
  const plan = DEFAULT_PLANS.find((item) => item.id === selectedSubscription.plan_id);
  const endDate = new Date(selectedSubscription.end_date);
  const daysRemaining = Math.max(0, Math.ceil((endDate.getTime() - Date.now()) / DAY_MS));

  return {
    ...selectedSubscription,
    plan,
    days_remaining: daysRemaining
  };
};

const requireAuth = () => {
  const token = Cookies.get('auth_token');
  if (!token) {
    throw new Error('401 Unauthorized. Please login first.');
  }

  const user = getCurrentUser();
  if (!user || !user.is_active) {
    throw new Error('401 Unauthorized. Session expired.');
  }

  return user;
};

const requireAdmin = () => {
  const user = requireAuth();
  if (user.role !== 'admin') {
    throw new Error('403 Forbidden. Admin access required.');
  }
  return user;
};

const requirePremium = () => {
  const user = requireAuth();
  const subscription = getCurrentSubscription(user.id);
  if (!subscription || subscription.plan.name !== 'Premium' || subscription.days_remaining <= 0) {
    throw new Error('Premium membership is required for smart control.');
  }
  return user;
};

const generateBotResponse = (message) => {
  const input = message.toLowerCase();

  if (input.includes('plan') || input.includes('price') || input.includes('membership')) {
    return [
      'We have two membership plans:',
      '- Basic: Rs 299/month',
      '- Premium: Rs 699/month with smart controls and priority seating',
      'You can subscribe from the Plans page anytime.'
    ].join('\n');
  }

  if (input.includes('facility') || input.includes('ac') || input.includes('chair') || input.includes('light')) {
    return [
      'Our key facilities include:',
      '- Silent study zones',
      '- Air-conditioned premium hall',
      '- Ergonomic chairs and wide desks',
      '- Adaptive lighting and charging points'
    ].join('\n');
  }

  if (input.includes('renew') || input.includes('expiry') || input.includes('expire')) {
    return 'You will see expiry alerts on your dashboard. You can renew instantly from the Plans page.';
  }

  if (input.includes('smart') || input.includes('fan') || input.includes('light control')) {
    return 'Smart controls are available for Premium members. You can control fan speed and lights in the Smart Control section.';
  }

  if (input.includes('seat') || input.includes('recommend')) {
    return 'Best seat suggestion: Silent Study Zone right wing between 10 AM and 1 PM for maximum availability.';
  }

  return 'I can help with memberships, facilities, pricing, renewals, and smart controls. What would you like to know?';
};

const apiService = {
  getToken() {
    return Cookies.get('auth_token');
  },

  setToken(token, userId) {
    Cookies.set('auth_token', token, { expires: 7 });
    if (userId) {
      localStorage.setItem(STORAGE_KEYS.currentUserId, String(userId));
    }
    emitAuthChanged();
  },

  removeToken() {
    Cookies.remove('auth_token');
    localStorage.removeItem(STORAGE_KEYS.currentUserId);
    emitAuthChanged();
  },

  getHeaders() {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    };
  },

  async backendRequest(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...(options.headers || {})
      }
    });

    let data = {};
    try {
      data = await response.json();
    } catch (error) {
      data = {};
    }

    if (!response.ok) {
      throw new Error(data.message || `API Error (${response.status})`);
    }

    return data;
  },

  async request(endpoint, options = {}) {
    if (!USE_MOCK_ONLY) {
      try {
        return await this.backendRequest(endpoint, options);
      } catch (error) {
        const isNetworkIssue =
          error instanceof TypeError ||
          /Failed to fetch|NetworkError|Load failed|fetch/i.test(error.message || '');

        if (!isNetworkIssue) {
          throw error;
        }
      }
    }

    return this.mockRequest(endpoint, options);
  },

  async mockRequest(endpoint, options = {}) {
    await wait(220);

    const method = (options.method || 'GET').toUpperCase();
    let body = {};
    if (options.body) {
      try {
        body = JSON.parse(options.body);
      } catch (error) {
        body = {};
      }
    }

    if (endpoint === '/auth/register' && method === 'POST') {
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);

      const username = String(body.username || '').trim();
      const email = String(body.email || '').trim();
      const password = String(body.password || '').trim();
      const fullName = String(body.full_name || '').trim();

      if (!username || !email || !password) {
        throw new Error('Username, email and password are required.');
      }

      const usernameTaken = users.some((user) => user.username.toLowerCase() === username.toLowerCase());
      if (usernameTaken) {
        throw new Error('Username already exists.');
      }

      const emailTaken = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
      if (emailTaken) {
        throw new Error('Email already registered.');
      }

      const newUser = {
        id: nextId(users),
        username,
        email,
        password,
        full_name: fullName,
        phone: '',
        role: 'user',
        is_active: true,
        created_at: new Date().toISOString()
      };

      users.push(newUser);
      writeJson(STORAGE_KEYS.users, users);

      const token = createToken(newUser.id);
      this.setToken(token, newUser.id);

      return {
        message: 'Registration successful.',
        access_token: token,
        user: sanitizeUser(newUser)
      };
    }

    if (endpoint === '/auth/login' && method === 'POST') {
      const username = String(body.username || '').trim();
      const password = String(body.password || '').trim();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);

      const user = users.find(
        (item) =>
          item.username.toLowerCase() === username.toLowerCase() &&
          item.password === password &&
          item.is_active
      );

      if (!user) {
        throw new Error('Invalid username or password.');
      }

      const token = createToken(user.id);
      this.setToken(token, user.id);

      return {
        message: 'Login successful.',
        access_token: token,
        user: sanitizeUser(user)
      };
    }

    if (endpoint === '/auth/profile' && method === 'GET') {
      const user = requireAuth();
      return { user: sanitizeUser(user) };
    }

    if (endpoint === '/auth/profile' && method === 'PUT') {
      const user = requireAuth();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
      const userIndex = users.findIndex((item) => item.id === user.id);

      if (userIndex === -1) {
        throw new Error('User not found.');
      }

      users[userIndex] = {
        ...users[userIndex],
        full_name: body.full_name ?? users[userIndex].full_name,
        phone: body.phone ?? users[userIndex].phone,
        email: body.email ?? users[userIndex].email
      };

      writeJson(STORAGE_KEYS.users, users);
      return {
        user: sanitizeUser(users[userIndex]),
        message: 'Profile updated successfully.'
      };
    }

    if (endpoint === '/auth/change-password' && method === 'POST') {
      const user = requireAuth();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
      const userIndex = users.findIndex((item) => item.id === user.id);

      if (userIndex === -1) {
        throw new Error('User not found.');
      }

      if (users[userIndex].password !== body.old_password) {
        throw new Error('Old password is incorrect.');
      }

      users[userIndex].password = body.new_password;
      writeJson(STORAGE_KEYS.users, users);
      return { message: 'Password changed successfully.' };
    }

    if (endpoint === '/subscriptions/plans' && method === 'GET') {
      return { plans: clone(DEFAULT_PLANS) };
    }

    if (endpoint === '/subscriptions/current' && method === 'GET') {
      const user = requireAuth();
      const subscription = getCurrentSubscription(user.id);
      return { subscription };
    }

    if (endpoint === '/subscriptions/create' && method === 'POST') {
      const user = requireAuth();
      const planId = Number(body.plan_id);
      const plan = DEFAULT_PLANS.find((item) => item.id === planId);

      if (!plan) {
        throw new Error('Selected plan does not exist.');
      }

      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);
      const start = new Date();
      const end = new Date(start.getTime() + plan.duration_days * DAY_MS);

      const newSubscription = {
        id: nextId(subscriptions),
        user_id: user.id,
        plan_id: plan.id,
        status: 'pending_payment',
        start_date: start.toISOString(),
        end_date: end.toISOString(),
        last_payment_date: null
      };

      subscriptions.push(newSubscription);
      writeJson(STORAGE_KEYS.subscriptions, subscriptions);

      return {
        message: 'Subscription created. Please complete payment.',
        subscription: {
          ...newSubscription,
          plan,
          days_remaining: Math.max(0, Math.ceil((end.getTime() - Date.now()) / DAY_MS))
        }
      };
    }

    if (endpoint === '/subscriptions/payments/process' && method === 'POST') {
      const user = requireAuth();
      const subscriptionId = Number(body.subscription_id);
      const upiAddress = String(body.upi_address || '').trim();

      if (!upiAddress.includes('@')) {
        throw new Error('Please enter a valid UPI address.');
      }

      if (upiAddress.toLowerCase().includes('fail')) {
        throw new Error('Payment failed. Please try another UPI ID.');
      }

      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);
      const subscriptionIndex = subscriptions.findIndex(
        (subscription) => subscription.id === subscriptionId && subscription.user_id === user.id
      );

      if (subscriptionIndex === -1) {
        throw new Error('Subscription not found.');
      }

      subscriptions[subscriptionIndex].status = 'active';
      subscriptions[subscriptionIndex].last_payment_date = new Date().toISOString();
      writeJson(STORAGE_KEYS.subscriptions, subscriptions);

      const payments = readJson(STORAGE_KEYS.payments, []);
      const plan = DEFAULT_PLANS.find((item) => item.id === subscriptions[subscriptionIndex].plan_id);
      const payment = {
        id: nextId(payments),
        user_id: user.id,
        subscription_id: subscriptionId,
        upi_address: upiAddress,
        amount: plan.price,
        status: 'success',
        paid_at: new Date().toISOString()
      };

      payments.push(payment);
      writeJson(STORAGE_KEYS.payments, payments);

      return {
        message: 'Payment successful. Subscription activated.',
        payment,
        subscription: getCurrentSubscription(user.id)
      };
    }

    const renewMatch = endpoint.match(/^\/subscriptions\/(\d+)\/renew$/);
    if (renewMatch && method === 'POST') {
      const user = requireAuth();
      const subscriptionId = Number(renewMatch[1]);
      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);
      const subscriptionIndex = subscriptions.findIndex(
        (subscription) => subscription.id === subscriptionId && subscription.user_id === user.id
      );

      if (subscriptionIndex === -1) {
        throw new Error('Subscription not found.');
      }

      const plan = DEFAULT_PLANS.find((item) => item.id === subscriptions[subscriptionIndex].plan_id);
      const currentEndDate = new Date(subscriptions[subscriptionIndex].end_date);
      const baseDate = currentEndDate > new Date() ? currentEndDate : new Date();
      const newEndDate = new Date(baseDate.getTime() + plan.duration_days * DAY_MS);

      subscriptions[subscriptionIndex].status = 'active';
      subscriptions[subscriptionIndex].end_date = newEndDate.toISOString();
      subscriptions[subscriptionIndex].last_payment_date = new Date().toISOString();
      writeJson(STORAGE_KEYS.subscriptions, subscriptions);

      return {
        message: 'Subscription renewed successfully.',
        subscription: getCurrentSubscription(user.id)
      };
    }

    if (endpoint === '/facilities' && method === 'GET') {
      return { facilities: clone(DEFAULT_FACILITIES) };
    }

    const facilityMatch = endpoint.match(/^\/facilities\/(\d+)$/);
    if (facilityMatch && method === 'GET') {
      const facilityId = Number(facilityMatch[1]);
      const facility = DEFAULT_FACILITIES.find((item) => item.id === facilityId);
      if (!facility) {
        throw new Error('Facility not found.');
      }
      return { facility: clone(facility) };
    }

    if (endpoint === '/devices' && method === 'GET') {
      requirePremium();
      return { devices: readJson(STORAGE_KEYS.devices, DEFAULT_DEVICES) };
    }

    const deviceMatch = endpoint.match(/^\/devices\/(\d+)$/);
    if (deviceMatch && method === 'GET') {
      requirePremium();
      const deviceId = Number(deviceMatch[1]);
      const devices = readJson(STORAGE_KEYS.devices, DEFAULT_DEVICES);
      const device = devices.find((item) => item.id === deviceId);
      if (!device) {
        throw new Error('Device not found.');
      }
      return { device };
    }

    const controlMatch = endpoint.match(/^\/devices\/(\d+)\/control$/);
    if (controlMatch && method === 'POST') {
      requirePremium();
      const deviceId = Number(controlMatch[1]);
      const devices = readJson(STORAGE_KEYS.devices, DEFAULT_DEVICES);
      const deviceIndex = devices.findIndex((item) => item.id === deviceId);

      if (deviceIndex === -1) {
        throw new Error('Device not found.');
      }

      devices[deviceIndex] = {
        ...devices[deviceIndex],
        status: body.status ?? devices[deviceIndex].status,
        value: typeof body.value === 'number' ? body.value : devices[deviceIndex].value,
        last_updated: new Date().toISOString()
      };

      writeJson(STORAGE_KEYS.devices, devices);
      return {
        message: 'Device updated successfully.',
        device: devices[deviceIndex]
      };
    }

    if (endpoint === '/devices' && method === 'POST') {
      requireAdmin();
      const devices = readJson(STORAGE_KEYS.devices, DEFAULT_DEVICES);
      const newDevice = {
        id: nextId(devices),
        device_name: String(body.device_name || 'New Device').trim(),
        device_type: body.device_type === 'fan' ? 'fan' : 'light',
        status: 'off',
        value: body.device_type === 'fan' ? 1 : 50,
        last_updated: new Date().toISOString()
      };

      devices.push(newDevice);
      writeJson(STORAGE_KEYS.devices, devices);
      return {
        message: 'Device added successfully.',
        device: newDevice
      };
    }

    if (endpoint === '/chatbot/chat' && method === 'POST') {
      const message = String(body.message || '').trim();
      if (!message) {
        throw new Error('Message cannot be empty.');
      }

      const history = readJson(STORAGE_KEYS.chatHistory, []);
      const botResponse = generateBotResponse(message);

      history.push({
        id: nextId(history),
        user_message: message,
        bot_response: botResponse,
        created_at: new Date().toISOString()
      });

      writeJson(STORAGE_KEYS.chatHistory, history);
      return { bot_response: botResponse };
    }

    if (endpoint.startsWith('/chatbot/history') && method === 'GET') {
      const url = new URL(`http://localhost${endpoint}`);
      const limit = Number(url.searchParams.get('limit') || 10);
      const history = readJson(STORAGE_KEYS.chatHistory, [])
        .slice()
        .reverse()
        .slice(0, limit);
      return { history };
    }

    if (endpoint === '/admin/users' && method === 'GET') {
      requireAdmin();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS).map(sanitizeUser);
      return { users };
    }

    const deleteUserMatch = endpoint.match(/^\/admin\/users\/(\d+)$/);
    if (deleteUserMatch && method === 'DELETE') {
      requireAdmin();
      const userId = Number(deleteUserMatch[1]);
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS).filter((user) => user.id !== userId);
      writeJson(STORAGE_KEYS.users, users);

      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []).filter(
        (subscription) => subscription.user_id !== userId
      );
      writeJson(STORAGE_KEYS.subscriptions, subscriptions);

      return { message: 'User deleted successfully.' };
    }

    const deactivateUserMatch = endpoint.match(/^\/admin\/users\/(\d+)\/deactivate$/);
    if (deactivateUserMatch && method === 'POST') {
      requireAdmin();
      const userId = Number(deactivateUserMatch[1]);
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
      const userIndex = users.findIndex((user) => user.id === userId);

      if (userIndex === -1) {
        throw new Error('User not found.');
      }

      users[userIndex].is_active = false;
      writeJson(STORAGE_KEYS.users, users);
      return { message: 'User deactivated successfully.' };
    }

    if (endpoint === '/admin/subscriptions' && method === 'GET') {
      requireAdmin();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
      const usersMap = users.reduce((acc, user) => {
        acc[user.id] = user;
        return acc;
      }, {});

      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []).map((subscription) => {
        const plan = DEFAULT_PLANS.find((item) => item.id === subscription.plan_id);
        return {
          ...subscription,
          plan,
          username: usersMap[subscription.user_id]?.username || 'Unknown User'
        };
      });

      return { subscriptions };
    }

    const cancelSubscriptionMatch = endpoint.match(/^\/admin\/subscriptions\/(\d+)\/cancel$/);
    if (cancelSubscriptionMatch && method === 'POST') {
      requireAdmin();
      const subscriptionId = Number(cancelSubscriptionMatch[1]);
      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);
      const subscriptionIndex = subscriptions.findIndex((item) => item.id === subscriptionId);

      if (subscriptionIndex === -1) {
        throw new Error('Subscription not found.');
      }

      subscriptions[subscriptionIndex].status = 'cancelled';
      writeJson(STORAGE_KEYS.subscriptions, subscriptions);
      return { message: 'Subscription cancelled.' };
    }

    if (endpoint === '/admin/stats' && method === 'GET') {
      requireAdmin();
      const users = readJson(STORAGE_KEYS.users, DEFAULT_USERS);
      const subscriptions = readJson(STORAGE_KEYS.subscriptions, []);

      const activeSubscriptions = subscriptions.filter((subscription) => subscription.status === 'active').length;
      const premiumActive = subscriptions.filter((subscription) => {
        const plan = DEFAULT_PLANS.find((item) => item.id === subscription.plan_id);
        return subscription.status === 'active' && plan?.name === 'Premium';
      }).length;

      return {
        stats: {
          total_users: users.length,
          active_users: users.filter((user) => user.is_active).length,
          active_subscriptions: activeSubscriptions,
          premium_active: premiumActive,
          total_devices: readJson(STORAGE_KEYS.devices, DEFAULT_DEVICES).length
        }
      };
    }

    throw new Error(`Mock endpoint not implemented: ${method} ${endpoint}`);
  },

  auth: {
    getSession: () => {
      const token = apiService.getToken();
      const user = getCurrentUser();
      return {
        isAuthenticated: Boolean(token && user),
        user: user ? sanitizeUser(user) : null
      };
    },

    register: async (username, email, password, fullName = '') => {
      const response = await apiService.request('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, email, password, full_name: fullName })
      });

      if (response.access_token) {
        apiService.setToken(response.access_token, response.user?.id);
      }

      return response;
    },

    login: async (username, password) => {
      const response = await apiService.request('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });

      if (response.access_token) {
        apiService.setToken(response.access_token, response.user?.id);
      }

      return response;
    },

    getProfile: async () => {
      return apiService.request('/auth/profile');
    },

    updateProfile: async (userData) => {
      return apiService.request('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(userData)
      });
    },

    changePassword: async (oldPassword, newPassword) => {
      return apiService.request('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword })
      });
    },

    logout: () => {
      apiService.removeToken();
    }
  },

  subscriptions: {
    getPlans: async () => {
      return apiService.request('/subscriptions/plans');
    },

    getCurrent: async () => {
      return apiService.request('/subscriptions/current');
    },

    create: async (planId) => {
      return apiService.request('/subscriptions/create', {
        method: 'POST',
        body: JSON.stringify({ plan_id: planId })
      });
    },

    renew: async (subscriptionId) => {
      return apiService.request(`/subscriptions/${subscriptionId}/renew`, {
        method: 'POST'
      });
    },

    processPayment: async (subscriptionId, upiAddress) => {
      return apiService.request('/subscriptions/payments/process', {
        method: 'POST',
        body: JSON.stringify({
          subscription_id: subscriptionId,
          upi_address: upiAddress
        })
      });
    }
  },

  facilities: {
    getAll: async () => {
      return apiService.request('/facilities');
    },

    getById: async (facilityId) => {
      return apiService.request(`/facilities/${facilityId}`);
    }
  },

  devices: {
    getAll: async () => {
      return apiService.request('/devices');
    },

    getById: async (deviceId) => {
      return apiService.request(`/devices/${deviceId}`);
    },

    control: async (deviceId, { status, value }) => {
      return apiService.request(`/devices/${deviceId}/control`, {
        method: 'POST',
        body: JSON.stringify({ status, value })
      });
    },

    add: async (deviceName, deviceType) => {
      return apiService.request('/devices', {
        method: 'POST',
        body: JSON.stringify({
          device_name: deviceName,
          device_type: deviceType
        })
      });
    }
  },

  chatbot: {
    sendMessage: async (message) => {
      return apiService.request('/chatbot/chat', {
        method: 'POST',
        body: JSON.stringify({ message })
      });
    },

    getHistory: async (limit = 10) => {
      return apiService.request(`/chatbot/history?limit=${limit}`);
    }
  },

  admin: {
    getUsers: async () => {
      return apiService.request('/admin/users');
    },

    deleteUser: async (userId) => {
      return apiService.request(`/admin/users/${userId}`, {
        method: 'DELETE'
      });
    },

    deactivateUser: async (userId) => {
      return apiService.request(`/admin/users/${userId}/deactivate`, {
        method: 'POST'
      });
    },

    getSubscriptions: async () => {
      return apiService.request('/admin/subscriptions');
    },

    cancelSubscription: async (subscriptionId) => {
      return apiService.request(`/admin/subscriptions/${subscriptionId}/cancel`, {
        method: 'POST'
      });
    },

    getStats: async () => {
      return apiService.request('/admin/stats');
    }
  }
};

export default apiService;
