import * as Constants from './constants';

/**
 * @name HttpHelper
 * @description - Utility method for using fetch in a convenient manner
 * @param {string} route address to ping
 * @param {string} method http method
 * @param {Object} payload object to send
 * @return {Promise} - Promise from the fetch call
 */
export default (route, method, payload) => {
  console.log(`params at HttpHelper: ${JSON.stringify(payload)}`)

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

  return fetch(url, options);
}
