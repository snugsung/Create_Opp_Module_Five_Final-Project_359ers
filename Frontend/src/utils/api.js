import { logNetworkError } from "./errorLogger";

export const api = {
  async get(url, options = {}) {
    return this.request("GET", url, null, options);
  },

  async post(url, data, options = {}) {
    return this.request("POST", url, data, options);
  },

  async put(url, data, options = {}) {
    return this.request("PUT", url, data, options);
  },

  // Cart quantity updates
  async patch(url, data, options = {}) {
    return this.request("PATCH", url, data, options);
  },

  async delete(url, options = {}) {
    return this.request("DELETE", url, null, options);
  },

  async request(method, url, data, options = {}) {
    const fullUrl = `http://localhost:8085${url}`;

    const token = sessionStorage.getItem("token");

    // Build headers
    const headers = {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    try {
      const response = await fetch(fullUrl, {
        method,
        headers,
        body: data ? JSON.stringify(data) : undefined,
        ...options,
      });

      if (!response.ok) {
        const error = new Error(`HTTP ${response.status} ${response.statusText}`);
        error.status = response.status;
        error.statusText = response.statusText;
        error.url = fullUrl;
        error.method = method;

        // Try to get error message from response body
        try {
          const errorData = await response.json();
          if (errorData.message) error.message = errorData.message;
          else if (errorData.errorMessage) error.message = errorData.errorMessage;
        } catch (e) {
          // Response is not JSON, keep original message
        }

        logNetworkError(error, `API ${method} ${url}`);
        throw error;
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return null;
      }

      return response.json();
    } catch (error) {
      // Handle network errors
      if (!error.status) {
        error.status = 0;
        error.statusText = "Network Error";
        error.url = fullUrl;
        error.method = method;
      }
      logNetworkError(error, `API ${method} ${url}`);
      throw error;
    }
  },
};
