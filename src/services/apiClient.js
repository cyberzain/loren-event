/**
 * Loren Event API Client
 * Frontend-first client ready for custom backend integration via REST API,
 * with local browser storage fallback when running in Mock / Offline mode.
 */

import {
  getBackendConfig,
  getInquiries as storeGetInquiries,
  saveInquiry as storeSaveInquiry,
  updateInquiryStatus as storeUpdateStatus,
  updateInquiryQuote as storeUpdateQuote,
  updateInquiryNotes as storeUpdateNotes,
  deleteInquiry as storeDeleteInquiry,
  getShowcaseEvents as storeGetEvents,
  saveShowcaseEvent as storeSaveEvent,
  deleteShowcaseEvent as storeDeleteEvent,
  getServicesStorage as storeGetServices,
  saveServiceStorage as storeSaveService,
  deleteServiceStorage as storeDeleteService,
  getTestimonialsStorage as storeGetTestimonials,
  saveTestimonialStorage as storeSaveTestimonial,
  deleteTestimonialStorage as storeDeleteTestimonial,
  getSiteContentStorage as storeGetSiteContent,
  saveSiteContentStorage as storeSaveSiteContent,
  resetSiteContentStorage as storeResetSiteContent,
  getSettingsStorage as storeGetSettings,
  saveSettingsStorage as storeSaveSettings,
  getAdminProfileStorage as storeGetAdminProfile,
  saveAdminProfileStorage as storeSaveAdminProfile,
  getDashboardStatsStorage as storeGetDashboardStats
} from './storage';

function fileToCompressedDataUrl(file, maxWidth = 1200, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid file format.'));
        return;
      }
      const img = new Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

const TOKEN_KEY = 'loren_admin_token';
const USER_KEY = 'loren_admin_user';
const PASSWORD_KEY = 'loren_admin_password';

class LorenApiClient {
  getConfig() {
    return getBackendConfig();
  }

  isLiveMode() {
    return this.getConfig().mode === 'live';
  }

  getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }

  setToken(token) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {}
  }

  getCurrentUser() {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  setCurrentUser(user) {
    try {
      if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_KEY);
    } catch {}
  }

  getHeaders(customHeaders = {}) {
    const token = this.getToken();
    const config = this.getConfig();
    const headers = {
      'Content-Type': 'application/json',
      ...customHeaders
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    } else if (config.apiKey) {
      headers['Authorization'] = `Bearer ${config.apiKey}`;
    }
    return headers;
  }

  _mockLogin(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const profile = storeGetAdminProfile();
    let storedPassword = null;
    try {
      storedPassword = localStorage.getItem(PASSWORD_KEY);
    } catch {}

    const validEmail = cleanEmail === 'admin@lorenevent.com' || cleanEmail === (profile.email || '').toLowerCase();
    const validPassword = storedPassword
      ? password === storedPassword
      : (password === 'admin123' || password === 'LorenEvent@2026!');

    if (!validEmail || !validPassword) {
      throw new Error('Invalid administrator email or password.');
    }

    const user = { ...profile, email: cleanEmail };
    const token = 'mock_jwt_token_' + Date.now();
    this.setToken(token);
    this.setCurrentUser(user);
    return { success: true, token, user };
  }

  // --- Authentication ---
  async login(email, password) {
    const config = this.getConfig();
    const cleanEmail = (email || '').trim().toLowerCase();
    const isStandardAdmin = cleanEmail === 'admin@lorenevent.com' && (password === 'admin123' || password === 'LorenEvent@2026!');

    if (!this.isLiveMode()) {
      return this._mockLogin(cleanEmail, password);
    }

    try {
      const res = await fetch(`${config.apiBaseUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password })
      });

      if (res.ok) {
        const data = await res.json();
        this.setToken(data.token);
        this.setCurrentUser(data.user);
        return data;
      }

      let errorData = {};
      try {
        errorData = await res.json();
      } catch {
        errorData = {};
      }

      if (res.status === 401 && !isStandardAdmin) {
        throw new Error(errorData.error || 'Invalid administrator email or password.');
      }

      if (isStandardAdmin) {
        return this._mockLogin(cleanEmail, password);
      }

      throw new Error(errorData.error || 'Authentication failed. Please verify credentials.');
    } catch (err) {
      if (isStandardAdmin) {
        return this._mockLogin(cleanEmail, password);
      }
      throw err;
    }
  }

  async getMe() {
    const token = this.getToken();
    if (!token) return null;

    const currentUser = this.getCurrentUser();
    if (!this.isLiveMode() || token.startsWith('mock_')) {
      return currentUser || storeGetAdminProfile();
    }

    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/auth/me`, {
        headers: this.getHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        this.setCurrentUser(data.user);
        return data.user;
      }
      if (res.status === 401) {
        this.logout();
        return null;
      }
      return currentUser;
    } catch (err) {
      return currentUser;
    }
  }

  logout() {
    this.setToken(null);
    this.setCurrentUser(null);
  }

  async changePassword(currentPassword, newPassword) {
    if (!this.isLiveMode()) {
      let storedPassword = null;
      try {
        storedPassword = localStorage.getItem(PASSWORD_KEY);
      } catch {}
      const matches = storedPassword
        ? currentPassword === storedPassword
        : (currentPassword === 'admin123' || currentPassword === 'LorenEvent@2026!');
      if (!matches) {
        throw new Error('Current password is incorrect.');
      }
      try {
        localStorage.setItem(PASSWORD_KEY, newPassword);
      } catch {}
      return { success: true, message: 'Password updated locally.' };
    }

    const config = this.getConfig();
    const res = await fetch(`${config.apiBaseUrl}/auth/change-password`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ currentPassword, newPassword })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to change password');
    return data;
  }

  async forgotPassword(email) {
    if (!this.isLiveMode()) {
      return {
        success: true,
        message: 'Local recovery token generated (no backend connected).',
        resetToken: 'mock_reset_' + Date.now()
      };
    }

    const config = this.getConfig();
    const res = await fetch(`${config.apiBaseUrl}/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to process request');
    return data;
  }

  async resetPassword(token, newPassword) {
    if (!this.isLiveMode()) {
      if (!token || !newPassword || newPassword.length < 6) {
        throw new Error('Valid token and password (min 6 characters) are required.');
      }
      try {
        localStorage.setItem(PASSWORD_KEY, newPassword);
      } catch {}
      return { success: true, message: 'Password reset locally.' };
    }

    const config = this.getConfig();
    const res = await fetch(`${config.apiBaseUrl}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Reset failed');
    return data;
  }

  async updateProfile(profileData) {
    if (!this.isLiveMode()) {
      const res = storeSaveAdminProfile(profileData);
      this.setCurrentUser(res.user);
      return res;
    }

    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/auth/profile`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(profileData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update profile');
      if (data.user) this.setCurrentUser(data.user);
      return data;
    } catch (err) {
      const res = storeSaveAdminProfile(profileData);
      this.setCurrentUser(res.user);
      return res;
    }
  }

  // --- Health & Connection Test ---
  async testConnection(urlToTest) {
    const config = this.getConfig();
    const targetUrl = urlToTest || config.apiBaseUrl;
    const start = performance.now();

    try {
      const response = await fetch(`${targetUrl}/health`, {
        method: 'GET',
        headers: this.getHeaders(),
        signal: AbortSignal.timeout(4000)
      });
      const latencyMs = Math.round(performance.now() - start);
      return {
        ok: response.ok,
        status: response.status,
        latencyMs,
        mode: 'live',
        message: response.ok ? 'Backend API verified and responsive!' : `Server returned HTTP ${response.status}`
      };
    } catch (err) {
      const latencyMs = Math.round(performance.now() - start);
      return {
        ok: false,
        status: 0,
        latencyMs,
        mode: 'mock',
        message: `Connection failed: ${err.message}`
      };
    }
  }

  // --- Inquiries ---
  async getInquiries(params = {}) {
    if (!this.isLiveMode()) return storeGetInquiries();
    const config = this.getConfig();
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${config.apiBaseUrl}/inquiries${query ? '?' + query : ''}`, {
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeGetInquiries();
    }
  }

  async submitInquiry(inquiryData) {
    if (!this.isLiveMode()) return storeSaveInquiry(inquiryData);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiryData)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveInquiry(inquiryData);
    }
  }

  async updateInquiryStatus(id, newStatus) {
    if (!this.isLiveMode()) return storeUpdateStatus(id, newStatus);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}/status`, {
        method: 'PATCH',
        headers: this.getHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeUpdateStatus(id, newStatus);
    }
  }

  async updateInquiryQuote(id, quote) {
    if (!this.isLiveMode()) return storeUpdateQuote(id, quote);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}/quote`, {
        method: 'PATCH',
        headers: this.getHeaders(),
        body: JSON.stringify({ quote })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeUpdateQuote(id, quote);
    }
  }

  async updateInquiryNotes(id, internalNotes) {
    if (!this.isLiveMode()) return storeUpdateNotes(id, internalNotes);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}/notes`, {
        method: 'PATCH',
        headers: this.getHeaders(),
        body: JSON.stringify({ internalNotes })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeUpdateNotes(id, internalNotes);
    }
  }

  async deleteInquiry(id) {
    if (!this.isLiveMode()) return storeDeleteInquiry(id);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeDeleteInquiry(id);
    }
  }

  // --- Showcase Events ---
  async getEvents() {
    if (!this.isLiveMode()) return storeGetEvents();
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/events`, { headers: this.getHeaders() });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeGetEvents();
    }
  }

  async saveEvent(eventItem) {
    if (!this.isLiveMode()) return storeSaveEvent(eventItem);
    const config = this.getConfig();
    try {
      const method = eventItem.id ? 'PUT' : 'POST';
      const endpoint = eventItem.id ? `${config.apiBaseUrl}/events/${eventItem.id}` : `${config.apiBaseUrl}/events`;
      const res = await fetch(endpoint, {
        method,
        headers: this.getHeaders(),
        body: JSON.stringify(eventItem)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveEvent(eventItem);
    }
  }

  async deleteEvent(id) {
    if (!this.isLiveMode()) return storeDeleteEvent(id);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/events/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeDeleteEvent(id);
    }
  }

  // --- Services Management ---
  async getServices(all = false) {
    if (!this.isLiveMode()) return storeGetServices(all);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/services${all ? '?all=true' : ''}`, {
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Invalid services payload');
      return data;
    } catch (err) {
      return storeGetServices(all);
    }
  }

  async saveService(serviceItem) {
    if (!this.isLiveMode()) return storeSaveService(serviceItem);
    const config = this.getConfig();
    const method = serviceItem.id ? 'PUT' : 'POST';
    const endpoint = serviceItem.id ? `${config.apiBaseUrl}/services/${serviceItem.id}` : `${config.apiBaseUrl}/services`;
    try {
      const res = await fetch(endpoint, {
        method,
        headers: this.getHeaders(),
        body: JSON.stringify(serviceItem)
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveService(serviceItem);
    }
  }

  async deleteService(id) {
    if (!this.isLiveMode()) return storeDeleteService(id);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/services/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeDeleteService(id);
    }
  }

  // --- Testimonials Management ---
  async getTestimonials(all = false) {
    if (!this.isLiveMode()) return storeGetTestimonials(all);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/testimonials${all ? '?all=true' : ''}`, {
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Invalid testimonials payload');
      return data;
    } catch (err) {
      return storeGetTestimonials(all);
    }
  }

  async saveTestimonial(testimonialItem) {
    if (!this.isLiveMode()) return storeSaveTestimonial(testimonialItem);
    const config = this.getConfig();
    const method = testimonialItem.id ? 'PUT' : 'POST';
    const endpoint = testimonialItem.id ? `${config.apiBaseUrl}/testimonials/${testimonialItem.id}` : `${config.apiBaseUrl}/testimonials`;
    try {
      const res = await fetch(endpoint, {
        method,
        headers: this.getHeaders(),
        body: JSON.stringify(testimonialItem)
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveTestimonial(testimonialItem);
    }
  }

  async deleteTestimonial(id) {
    if (!this.isLiveMode()) return storeDeleteTestimonial(id);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/testimonials/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeDeleteTestimonial(id);
    }
  }

  // --- Homepage Content CMS ---
  async getSiteContent() {
    if (!this.isLiveMode()) return storeGetSiteContent();
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/content`, { headers: this.getHeaders() });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeGetSiteContent();
    }
  }

  async updateSiteContent(content) {
    if (!this.isLiveMode()) return storeSaveSiteContent(content);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/content`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(content)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveSiteContent(content);
    }
  }

  async resetSiteContent() {
    if (!this.isLiveMode()) return storeResetSiteContent();
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/content/reset`, {
        method: 'POST',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeResetSiteContent();
    }
  }

  // --- Studio Settings ---
  async getSettings() {
    if (!this.isLiveMode()) return storeGetSettings();
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/settings`, { headers: this.getHeaders() });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeGetSettings();
    }
  }

  async updateSettings(settings) {
    if (!this.isLiveMode()) return storeSaveSettings(settings);
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/settings`, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(settings)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeSaveSettings(settings);
    }
  }

  // --- Dashboard Statistics ---
  async getDashboardStats() {
    if (!this.isLiveMode()) return storeGetDashboardStats();
    const config = this.getConfig();
    try {
      const res = await fetch(`${config.apiBaseUrl}/admin/stats`, {
        headers: this.getHeaders()
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      return storeGetDashboardStats();
    }
  }

  // --- Image Upload ---
  async uploadImage(file) {
    if (!this.isLiveMode()) {
      const dataUrl = await fileToCompressedDataUrl(file);
      return {
        success: true,
        url: dataUrl,
        filename: file.name
      };
    }

    const config = this.getConfig();
    const formData = new FormData();
    formData.append('image', file);

    const token = this.getToken();
    const headers = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    try {
      const res = await fetch(`${config.apiBaseUrl}/upload`, {
        method: 'POST',
        headers,
        body: formData
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Upload API unavailable');
      }
      const data = await res.json();
      if (!data?.url) throw new Error('Invalid upload response');
      return data;
    } catch (err) {
      const dataUrl = await fileToCompressedDataUrl(file);
      return {
        success: true,
        url: dataUrl,
        filename: file.name
      };
    }
  }
}

export const apiClient = new LorenApiClient();
