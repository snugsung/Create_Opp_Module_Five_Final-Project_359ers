package io.catalyte.training.sportsproducts.auth;

public interface AuthService {

  /**
   * Authenticates user with email and password
   * @param credentials user credentials
   * @return JWT token
   */
  AuthToken login(Credential credentials);

  /**
   * Authenticates user with Google OAuth token
   * @param googleToken Google ID token
   * @return JWT token
   */
  AuthToken loginWithGoogle(String googleToken);
}
