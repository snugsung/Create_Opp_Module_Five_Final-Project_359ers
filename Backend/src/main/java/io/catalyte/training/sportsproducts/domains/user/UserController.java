package io.catalyte.training.sportsproducts.domains.user;

import static io.catalyte.training.sportsproducts.constants.Paths.USERS_PATH;

import io.catalyte.training.sportsproducts.auth.AuthService;
import io.catalyte.training.sportsproducts.auth.AuthToken;
import io.catalyte.training.sportsproducts.auth.Credential;
import org.apache.logging.log4j.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.http.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import javax.validation.Valid;

/**
 * Rest controller for the user entity
 */
@RestController
@RequestMapping(value = USERS_PATH)
public class UserController {

  Logger logger = LogManager.getLogger(UserController.class);


  private final UserServiceImpl userService;
  private final AuthService authService;

  @Autowired
  public UserController(UserServiceImpl userService, AuthService authService) {
    this.userService = userService;
    this.authService = authService;
  }

  // METHODS

  /**
   * Controller method for registering a new user (no authentication required)
   *
   * @param request registration data
   * @return AuthToken
   */
  @PostMapping()
  public ResponseEntity<AuthToken> createUser(@Valid @RequestBody RegisterRequestDTO request) {
    logger.info("Request received for createUser");

    User user = new User();
    user.setFirstName(request.getFirstName());
    user.setLastName(request.getLastName());
    user.setEmail(request.getEmail());

    user.setStreet(request.getStreet());
    user.setCity(request.getCity());
    user.setState(request.getState());
    user.setZipcode(request.getZipcode());
    user.setPhoneNumber(request.getPhoneNumber());
    user.setProfileImage(request.getProfileImage());

    user.setPassword(request.getPassword());

    userService.createUser(user);

    Credential cred = new Credential();
    cred.setEmail(request.getEmail());
    cred.setPassword(request.getPassword());

    AuthToken token = authService.login(cred);

    return new ResponseEntity<>(token, HttpStatus.CREATED);
  }

  /**
   * Controller method for updating the user
   *
   * @param id          Id of the user to update
   * @param user        User to update
   * @param bearerToken String value in the Authorization property of the header
   * @return User - Updated user
   */
  @PutMapping(path = "/{id}")
  public ResponseEntity<User> updateUser(
      @PathVariable Long id,
      @RequestBody User user,
      @RequestHeader("Authorization") String bearerToken
  ) {
    logger.info("Request received for updateUser");
    return new ResponseEntity<>(userService.updateUser(bearerToken, id, user), HttpStatus.OK);
  }

  /**
   * Controller method for getting a user by email
   *
   * @param email Email to get user by
   * @return User found in database
   */
  @GetMapping(path = "/{email}")
  public ResponseEntity<User> getUserByEmail(
      @PathVariable String email
  ) {
    logger.info("Request received for getUserByEmail");
    return new ResponseEntity<>(userService.getUserByEmail(email), HttpStatus.OK);
  }

}
