/**
 * Loren Event API Client
 * -------------------------------------------------------------
 * Prepared for Backend Collaboration:
 * - In 'mock' mode (default), operations use local simulated storage.
 * - In 'live' mode, requests are sent via standard fetch() to the configured API base URL.
 * 
 * Your backend collaborator can point this to their Node/Express, Python, Go, or
 * cloud server simply by setting VITE_API_URL or updating config in the Backend Hub.
 */

import {
  getBackendConfig,
  getInquiries,
  saveInquiry,
  updateInquiryStatus as storeUpdateStatus,
  deleteInquiry as storeDeleteInquiry,
  getShowcaseEvents,
  saveShowcaseEvent as storeSaveEvent,
  deleteShowcaseEvent as storeDeleteEvent
} from './storage';

const delay = (ms = 180) => new Promise(res => setTimeout(res, ms));

class LorenApiClient {
  getConfig() {
    return getBackendConfig();
  }

  getHeaders() {
    const config = this.getConfig();
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.apiKey || 'loren_live_token'}`
    };
  }

  async testConnection(urlToTest) {
    const config = this.getConfig();
    const targetUrl = urlToTest || config.apiBaseUrl;
    const start = performance.now();

    if (config.mode === 'mock' && !urlToTest) {
      await delay(120);
      return {
        ok: true,
        status: 200,
        latencyMs: Math.round(performance.now() - start),
        mode: 'mock',
        message: 'Mock service is active and responsive (Simulated API)'
      };
    }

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
        message: response.ok ? 'Backend API connection verified successfully!' : `Server returned HTTP ${response.status}`
      };
    } catch (err) {
      const latencyMs = Math.round(performance.now() - start);
      return {
        ok: false,
        status: 0,
        latencyMs,
        mode: 'live',
        message: `Connection failed: ${err.message}`
      };
    }
  }

  // --- Inquiries ---
  async getInquiries() {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/inquiries`, { headers: this.getHeaders() });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return getInquiries();
  }

  async submitInquiry(inquiryData) {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/inquiries`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(inquiryData)
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return saveInquiry(inquiryData);
  }

  async updateInquiryStatus(id, newStatus) {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}/status`, {
        method: 'PATCH',
        headers: this.getHeaders(),
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return storeUpdateStatus(id, newStatus);
  }

  async deleteInquiry(id) {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/inquiries/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return storeDeleteInquiry(id);
  }

  // --- Showcase Events ---
  async getEvents() {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/events`, { headers: this.getHeaders() });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return getShowcaseEvents();
  }

  async saveEvent(eventItem) {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const method = eventItem.id ? 'PUT' : 'POST';
      const endpoint = eventItem.id ? `${config.apiBaseUrl}/events/${eventItem.id}` : `${config.apiBaseUrl}/events`;
      const res = await fetch(endpoint, {
        method,
        headers: this.getHeaders(),
        body: JSON.stringify(eventItem)
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return storeSaveEvent(eventItem);
  }

  async deleteEvent(id) {
    const config = this.getConfig();
    if (config.mode === 'live') {
      const res = await fetch(`${config.apiBaseUrl}/events/${id}`, {
        method: 'DELETE',
        headers: this.getHeaders()
      });
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      return await res.json();
    }
    await delay();
    return storeDeleteEvent(id);
  }
}

export const apiClient = new LorenApiClient();
