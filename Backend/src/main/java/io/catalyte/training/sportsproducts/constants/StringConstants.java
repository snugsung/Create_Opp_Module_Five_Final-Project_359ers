package io.catalyte.training.sportsproducts.constants;

public class StringConstants {

  // Exceptions and Errors
  public static final String NOT_FOUND = "404 Not Found";
  public static final String BAD_REQUEST = "400 Bad Request";
  public static final String CONFLICT = "409 Conflict";
  public static final String SERVER_ERROR = "500 An unexpected error occurred.";
  public static final String SERVICE_UNAVAILABLE = "503 Service Unavailable";
  public static final String UNAUTHORIZED = "401 Unauthorized";
  public static final String INVALID_EMAIL_PASSWORD = "Invalid email or password";
  public static final String MISSING_INVALID_ERROR = "Authorization token is missing or invalid";

  // Google Client ID
  public static final String GOOGLE_CLIENT_ID = "912899852587-7996nh9mlpvpa2446q0il4f9hj5o492h.apps.googleusercontent.com";

  // JWT Constants (from hotel-api)
  public static final String SECRET_KEY = "secret";
  public static final String ISSUER = "sportsproducts-api";
  public static final String AUTHORIZATION_HEADER_NAME = "Authorization";
  public static final String TOKEN_PREFIX = "Bearer ";
  public static final String ROLES_ATTRIBUTE = "role";
  public static final String EMAIL_ATTRIBUTE = "email";
  public static final String CLAIMS_ATTRIBUTE = "claims";
  public static final String APPLICATION_JSON = "application/json";

  // Authentication Types
  public static final String AUTH_TYPE_EMAIL = "EMAIL";
  public static final String AUTH_TYPE_GOOGLE = "GOOGLE";
}
