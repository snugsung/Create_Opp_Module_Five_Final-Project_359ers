import { jwtDecode } from "jwt-decode";

// utility funtions for storing and retrieving our auth token for the session using the sessionStorage browser API: https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage

/**
 * returns the result of parsing the "token" item in sessionStorage as JSON
 * @returns 
 */
const getSessionToken = () => {
    return JSON.parse(sessionStorage.getItem("token"));
}

/**
 * returns the contents of the "rawToken" intem in sessionStorage as a string
 * @returns 
 */
const getSessionTokenContent = () => {
    return sessionStorage.getItem("tokenContent");
}

/**
 * takes the raw JSON Web Token data from the API and saves two versions of it: a "rawToken" that we include in the headers of subsequent http requests, and a "token" that we refer to for identifying the user role (i.e., "employee" or "manager")
 * @param {*} tokenData 
 */
const setSessionToken = (tokenData) => {
    sessionStorage.setItem("token", tokenData)
    sessionStorage.setItem("tokenContent", JSON.stringify(jwtDecode(tokenData)));
}

/**
 * deletes all token information from SessionStorage
 */
const clearSessionToken = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("tokenContent");
}

export {getSessionToken, getSessionTokenContent, setSessionToken, clearSessionToken};
