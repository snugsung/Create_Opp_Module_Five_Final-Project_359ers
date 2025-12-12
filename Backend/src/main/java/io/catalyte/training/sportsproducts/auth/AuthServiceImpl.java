package io.catalyte.training.sportsproducts.auth;

import static io.catalyte.training.sportsproducts.constants.StringConstants.INVALID_EMAIL_PASSWORD;
import static io.catalyte.training.sportsproducts.constants.StringConstants.ISSUER;
import static io.catalyte.training.sportsproducts.constants.StringConstants.ROLES_ATTRIBUTE;
import static io.catalyte.training.sportsproducts.constants.StringConstants.SECRET_KEY;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import io.catalyte.training.sportsproducts.domains.user.User;
import io.catalyte.training.sportsproducts.domains.user.UserService;
import java.util.Date;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthServiceImpl implements AuthService {

  private final UserService userService;
  private final BCryptPasswordEncoder bCryptPasswordEncoder;
  private final GoogleAuthService googleAuthService;

  @Autowired
  public AuthServiceImpl(UserService userService, BCryptPasswordEncoder bCryptPasswordEncoder,
      GoogleAuthService googleAuthService) {
    this.userService = userService;
    this.bCryptPasswordEncoder = bCryptPasswordEncoder;
    this.googleAuthService = googleAuthService;
  }

  @Override
  public AuthToken login(Credential credentials) {
    if (credentials.getEmail() == null || credentials.getPassword() == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, INVALID_EMAIL_PASSWORD);
    }

    String email = credentials.getEmail();
    String password = credentials.getPassword();

    User user = userService.findByEmail(email);

    if (user == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, INVALID_EMAIL_PASSWORD);
    }

    String passwordOnFile = user.getPassword();

    if (passwordOnFile == null || !bCryptPasswordEncoder.matches(password, passwordOnFile)) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, INVALID_EMAIL_PASSWORD);
    }

    Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);
    String jwtToken =
        JWT.create()
            .withIssuer(ISSUER)
            .withClaim(ROLES_ATTRIBUTE, user.getRole())
                .withClaim("firstName", user.getFirstName())
            .withSubject(email)
            .withIssuedAt(new Date())
            .sign(algorithm);

    return new AuthToken(jwtToken);
  }

  @Override
  public AuthToken loginWithGoogle(String googleToken) {
    if (googleToken == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Google token is required");
    }

    // Create a fake user object to pass to authenticateUser (it only uses the email)
    User tempUser = new User();
    tempUser.setEmail("");

    // Verify Google token and extract email
    GoogleIdToken idToken;
    try {
      String bearerToken = "Bearer " + googleToken;
      // GoogleAuthService.authenticateUser expects bearerToken and user
      // But we need to call the verifier directly instead
      // Let's get the token and verify it ourselves

      com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier verifier =
          new com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier.Builder(
              new com.google.api.client.http.javanet.NetHttpTransport(),
              new com.google.api.client.json.gson.GsonFactory()
          )
              .setAudience(java.util.Collections.singletonList(
                  io.catalyte.training.sportsproducts.constants.StringConstants.GOOGLE_CLIENT_ID))
              .build();

      idToken = verifier.verify(googleToken);

      if (idToken == null) {
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid Google token");
      }
    } catch (Exception e) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
          "Failed to verify Google token: " + e.getMessage());
    }

    // Extract email from Google token
    String email = idToken.getPayload().getEmail();

    // Find user by email
    User user = userService.findByEmail(email);

    if (user == null) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
          "No user found with email: " + email);
    }

    // Generate JWT token with same algorithm as email/password login
    Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);
    String jwtToken =
        JWT.create()
            .withIssuer(ISSUER)
            .withClaim(ROLES_ATTRIBUTE, user.getRole())
            .withSubject(email)
            .withIssuedAt(new Date())
            .sign(algorithm);

    return new AuthToken(jwtToken);
  }
}
