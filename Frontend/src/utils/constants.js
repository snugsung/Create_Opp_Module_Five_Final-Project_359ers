export const API_ERROR = "Oops, something went wrong";

// Enhanced error messages with status codes
export const getErrorMessage = (error) => {
  if (!error) return API_ERROR;

  // If error has a status code, show it
  if (error.status !== undefined) {
    if (error.status === 0) {
      return "Network Error: Unable to connect to server. Please check your internet connection.";
    } else if (error.status === 400) {
      return `Error ${error.status}: Bad Request - ${
        error.message || "Invalid request"
      }`;
    } else if (error.status === 401) {
      return `Error ${error.status}: Unauthorized - Please log in again`;
    } else if (error.status === 403) {
      return `Error ${error.status}: Forbidden - You don't have permission`;
    } else if (error.status === 404) {
      return `Error ${error.status}: Not Found - Resource doesn't exist`;
    } else if (error.status === 409) {
      return `Error ${error.status}: Conflict - ${
        error.message || "Data conflict"
      }`;
    } else if (error.status === 500) {
      return `Error ${error.status}: Server Error - Please try again later`;
    } else if (error.status >= 400 && error.status < 500) {
      return `Error ${error.status}: Client Error - ${
        error.message || "Request error"
      }`;
    } else if (error.status >= 500) {
      return `Error ${error.status}: Server Error - ${
        error.message || "Server problem"
      }`;
    }
  }

  // Fallback to generic error with the message
  return error.message || API_ERROR;
};

// Export HttpHelper as default
export default async function HttpHelper(route, method, payload) {
  console.log(`params at HttpHelper: ${JSON.stringify(payload)}`);

  let url = BASE_URL_API + route;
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

  return fetch(url, options);
}

export const BASE_URL_API = "http://localhost:8085";
export const PLACEHOLDER_IMAGE =
  "https://www.signfix.com.au/wp-content/uploads/2017/09/placeholder-600x400.png";
export const PURCHASE_ENDPOINT = "/purchases";
export const PRODUCTS_ENDPOINT = "/products";
export const DEPARTMENTS = ["Men", "Women", "Kids", "Pets"];

export const CATEGORY_IMAGES = {
  // Sports categories
  Golf: "/images/golf2.webp",
  Soccer: "/images/soccer2.webp",
  Basketball: "/images/basketball2.webp",
  Hockey: "/images/hockey2.webp",
  Football: "/images/football2.webp",
  Running: "/images/running2.webp",
  Baseball: "/images/baseball2.webp",
  Skateboarding: "/images/skateboarding2.webp",
  Boxing: "/images/mens-boxing2.webp",
  Weightlifting: "/images/weightlifting-mens2.webp",

  // Pets categories
  Food: "/images/pets-food.png",
  Toys: "/images/pets-toys.png",
  Accessories: "/images/pets-accessories.png",
  Health: "/images/pets-health.png",
};
