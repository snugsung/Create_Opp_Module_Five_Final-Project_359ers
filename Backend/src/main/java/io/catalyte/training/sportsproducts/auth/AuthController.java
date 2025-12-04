package io.catalyte.training.sportsproducts.auth;

import javax.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {

  private final AuthService authService;

  @Autowired
  public AuthController(AuthService authService) {
    this.authService = authService;
  }

  /**
   * Email/password login endpoint
   * @param credentials user email and password
   * @return JWT token
   */
  @PostMapping("/login")
  public ResponseEntity<AuthToken> login(@Valid @RequestBody Credential credentials) {
    AuthToken token = authService.login(credentials);
    return new ResponseEntity<>(token, HttpStatus.OK);
  }

  /**
   * Google OAuth login endpoint
   * @param requestBody contains googleToken field
   * @return JWT token
   */
  @PostMapping("/login/google")
  public ResponseEntity<AuthToken> loginWithGoogle(@RequestBody GoogleTokenRequest requestBody) {
    AuthToken token = authService.loginWithGoogle(requestBody.getGoogleToken());
    return new ResponseEntity<>(token, HttpStatus.OK);
  }

  /**
   * DTO for Google token request
   */
  public static class GoogleTokenRequest {
    private String googleToken;

    public GoogleTokenRequest() {}

    public GoogleTokenRequest(String googleToken) {
      this.googleToken = googleToken;
    }

    public String getGoogleToken() {
      return googleToken;
    }

    public void setGoogleToken(String googleToken) {
      this.googleToken = googleToken;
    }
  }
}
