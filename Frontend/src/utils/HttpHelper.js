import * as Constants from "./constants";

/**
 * @name HttpHelper
 * @param {string} route - API route (e.g. "/login")
 * @param {string} method - HTTP method
 * @param {Object} payload - request body (or query params for GET)
 * @return {Promise<Response>}
 */
export default async function HttpHelper(route, method, payload) {
  let url = Constants.BASE_URL_API + route;

  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
  };

  // For GET requests, convert payload to query parameters
  if (method === "GET" && payload) {
    const params = new URLSearchParams(payload);
    url += (route.includes("?") ? "&" : "?") + params.toString();
  } else if (payload) {
    // For non-GET requests, add payload to body
    options.body = JSON.stringify(payload);
  }

  try {
    const response = await fetch(url, options);

    // Log HTTP errors, but do not throw
    if (!response.ok) {
      console.error(
        `HTTP Error [${response.status} ${response.statusText}]: ${method} ${url}`
      );

      // Try to log backend message without consuming the main response body
      try {
        const cloned = response.clone();
        const errorData = await cloned.json().catch(() => null);
        if (errorData) {
          console.error("HTTP Error Body:", errorData);
        }
      } catch {
        
      }
    }

    return response;
  } catch (error) {
    // True network failures
    console.error(`Network Connection Error: ${method} ${url}`, error);

    const networkError = new Error("Network Error: Unable to connect to server");
    networkError.status = 0;
    networkError.statusText = "Network Connection Failed";
    networkError.url = url;
    networkError.method = method;

    throw networkError;
  }
}
