// utils/HttpHelper.js
import * as Constants from './constants';

/**
 * @name HttpHelper
 * @description - Utility method for using fetch in a convenient manner
 * @param {string} route address to ping
 * @param {string} method http method
 * @param {Object} payload object to send
 * @return {Promise} - Promise from the fetch call
 */
export default async function HttpHelper(route, method, payload) {
  console.log(`params at HttpHelper: ${JSON.stringify(payload)}`);

  let url = Constants.BASE_URL_API + route;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${sessionStorage.getItem('token')}`
    }
  };

  // For GET requests, convert payload to query parameters
  if (method === 'GET' && payload) {
    const params = new URLSearchParams(payload);
    url += (route.includes('?') ? '&' : '?') + params.toString();
  } else if (payload) {
    // For non-GET requests, add payload to body
    options.body = JSON.stringify(payload);
  }

  try {
    const response = await fetch(url, options);
    
    // Capture response status and status text
    const status = response.status;
    const statusText = response.statusText;
    
    if (!response.ok) {
      // Log network error details
      console.error(`Network Error [${status} ${statusText}]: ${method} ${url}`);
      
      // Try to get error message from response body
      let errorMessage = `${status} ${statusText}`;
      try {
        const errorData = await response.json();
        if (errorData.message) {
          errorMessage += `: ${errorData.message}`;
        } else if (errorData.errorMessage) {
          errorMessage += `: ${errorData.errorMessage}`;
        }
      } catch (e) {
        // If response is not JSON, use status text
        errorMessage = `${status} ${statusText}`;
      }
      
      // Create enhanced error with status code
      const enhancedError = new Error(errorMessage);
      enhancedError.status = status;
      enhancedError.statusText = statusText;
      enhancedError.url = url;
      enhancedError.method = method;
      
      throw enhancedError;
    }
    
    return response;
  } catch (error) {
    // Log network connection errors
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      console.error(`Network Connection Error: Failed to connect to ${url}`);
      const networkError = new Error(`Network Error: Unable to connect to server`);
      networkError.status = 0;
      networkError.statusText = 'Network Connection Failed';
      networkError.url = url;
      networkError.method = method;
      throw networkError;
    }
    
    // Re-throw enhanced errors
    if (error.status) {
      console.error(`HTTP Error [${error.status}]: ${error.message}`);
    }
    
    throw error;
  }
}