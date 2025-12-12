import HttpHelper from "../utils/HttpHelper";
import * as Constants from "../utils/constants";
import { getSessionTokenContent } from "../utils/sessionStorageManager";

/**
 * Gets the current authenticated user's email from the JWT token
 * @returns {string|null} user email or null if not authenticated
 */
export const getCurrentUserEmail = () => {
  try {
    const tokenContent = getSessionTokenContent();
    if (tokenContent) {
      const decoded = JSON.parse(tokenContent);
      return decoded.sub; // JWT standard: 'sub' (subject) contains the email
    }
  } catch (error) {
    console.error("Error getting user email from token:", error);
  }
  return null;
};

/**
 * Fetches user data by email
 * @param {string} email - user's email address
 * @returns {Promise} user data
 */
export const getUserByEmail = async (email) => {
  try {
    const response = await HttpHelper(`/users/${email}`, "GET", null);

    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.status}`);
    }

    const userData = await response.json();
    console.log("--- USER PROFILE DATA RECIEVED: ===", userData);

    return userData;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};

/**
 * Gets the current authenticated user's profile
 * @returns {Promise} user profile data
 */
export const getCurrentUser = async () => {
  const email = getCurrentUserEmail();
  if (!email) {
    throw new Error("No authenticated user found");
  }

  return await getUserByEmail(email);
};
