import { useState, useEffect, useRef } from "react";
import { useCart } from "../../context/CartContext";
import HttpHelper from "../../utils/HttpHelper";
import { logNetworkError, createUserFriendlyError } from "../../utils/errorLogger";
import { setSessionToken } from "../../utils/sessionStorageManager";
import styles from "./LoginModal.module.css";

/**
 * @name LoginModal
 * @description Modal component for user login/signup
 * @param {Function} onClose - Callback function to close the modal
 * @param {Function} onLoginSuccess - Callback function called after successful login/signup
 * @param {string} message - message shown in login mode (e.g.,"Please log in to continue")
 * @return component
 */
const LoginModal = ({ onClose, onLoginSuccess, message }) => {
  // Controls which form the modal displays
  const [mode, setMode] = useState("login");

  // Shared fields used by both login + signup
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup-only fields used to create a new user
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [phone, setPhone] = useState("");
  const [profileImage, setProfileImage] = useState("");

  // Stores per-field validation messages
  const [fieldErrors, setFieldErrors] = useState({});

  // Stores top-level errors (bad credentials, server message, network issues, etc.)
  const [error, setError] = useState("");

  // Disables UI / prevents double submits while requests are in flight
  const [isLoading, setIsLoading] = useState(false);

  // Used to sync the authenticated user's cart after login/signup
  const { reloadCartFromServer } = useCart();

  // Used only to decide when to show the password requirements hint
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Used to focus the email field when the modal opens
  const emailInputRef = useRef(null);

  // Modal behavior: lock background scroll, focus input, allow ESC to close, cleanup on unmount
  useEffect(() => {
    document.body.style.overflow = "hidden";
    emailInputRef.current?.focus();

    const onKeyDown = (e) => {
      // Prevent closing mid-request so the user can't interrupt auth flow accidentally
      if (e.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, isLoading]);

  // Clears all fields + errors so switching modes doesn't carry stale input/validation
  const resetForm = () => {
    setEmail("");
    setPassword("");
    setFirstName("");
    setLastName("");
    setConfirmPassword("");
    setStreet("");
    setCity("");
    setStateValue("");
    setZipcode("");
    setPhone("");
    setProfileImage("");
    setError("");
    setFieldErrors({});
    setPasswordFocused(false);
  };

  // Switch to login mode and reset inputs/errors
  const switchToLogin = () => {
    setMode("login");
    resetForm();
  };

  // Switch to signup mode and reset inputs/errors
  const switchToSignup = () => {
    setMode("signup");
    resetForm();
  };

  // Validates signup fields and populates fieldErrors for inline display
  const validateSignup = () => {
    const errors = {};

    if (!firstName.trim()) errors.firstName = "First name is required.";
    if (!lastName.trim()) errors.lastName = "Last name is required.";

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Please enter a valid email address";
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters long.";
    } else if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      errors.password =
        "Password must include at least one uppercase letter and one number.";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!street.trim()) errors.street = "Street is required.";
    if (!city.trim()) errors.city = "City is required.";
    if (!stateValue.trim()) errors.state = "State is required.";

    if (!zipcode.trim()) {
      errors.zipcode = "Zip code is required.";
    } else if (!/^\d{5}$/.test(zipcode)) {
      errors.zipcode = "Zip code must be 5 digits.";
    }

    if (!phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9\-\+\s()]+$/.test(phone)) {
      errors.phone = "Please enter a valid phone number.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handles both login + signup submissions based on the current mode
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setIsLoading(true);

    try {
      if (mode === "login") {
        // Login request
        const response = await HttpHelper("/login", "POST", { email, password });

        // Handle backend errors (non-2xx)
        if (!response.ok) {
          // Always show user-friendly auth error on 400/401/403
          // (backend may return 400 for validation failures)
          if (
            response.status === 400 ||
            response.status === 401 ||
            response.status === 403
          ) {
            setError("Invalid email or password.");
          } else {
            const errorData = await response.json().catch(() => ({}));
            setError(errorData.message || "Login failed. Please try again.");
          }

          setIsLoading(false);
          return;
        }

        const data = await response.json();

        if (data.token) {
          // Persist auth token so future API calls are authenticated
          setSessionToken(data.token);

          // Ensure cart reflects the authenticated user immediately
          await reloadCartFromServer();

          setIsLoading(false);
          if (onLoginSuccess) onLoginSuccess();
          onClose();
        } else {
          setError("Login failed. No token received.");
          setIsLoading(false);
        }
      } else {
        // Validate signup client-side before sending the request
        const isValid = validateSignup();
        if (!isValid) {
          setIsLoading(false);
          return;
        }

        // Signup request (creating user and expecting auto-login token)
        const response = await HttpHelper("/users", "POST", {
          firstName,
          lastName,
          email,
          password,
          street,
          city,
          state: stateValue, 
          zipcode,
          phoneNumber: phone, 
          profileImage,
        });

        // Handle backend errors (non-2xx)
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          setError(
            errorData.message ||
              "Signup failed. Please check your information and try again."
          );
          setIsLoading(false);
          return;
        }

        const data = await response.json();

        if (data.token) {
          setSessionToken(data.token);
          await reloadCartFromServer();

          setIsLoading(false);
          if (onLoginSuccess) onLoginSuccess();
          onClose();
        } else {
          setError(
            "Signup successful, but failed to receive authentication token."
          );
          setIsLoading(false);
        }
      }
    } catch (err) {
      // Logs the raw error for debugging + sets a user-friendly message for the UI
      // With the updated HttpHelper, this catch should only be network/unexpected errors
      logNetworkError(err, "LoginModal handleSubmit");
      setError(createUserFriendlyError(err));
      setIsLoading(false);
    }
  };

  // Only show password hint in signup mode when user is interacting or has typed something
  const showSignupPasswordHint =
    mode === "signup" && (passwordFocused || password.length > 0);

  return (
    // Clicking the dark overlay closes the modal (disabled while loading)
    <div className={styles.overlay} onClick={!isLoading ? onClose : undefined}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h5 className={styles.title}>{mode === "login" ? "Login" : "Sign Up"}</h5>
          <button
            className={styles.closeButton}
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close"
            type="button"
          >
            &times;
          </button>
        </div>

        <div className={styles.body}>
          {/* Helper message that only shows on login */}
          {mode === "login" && message && (
            <div className={styles.message}>{message}</div>
          )}

          {/* Main form shared by login + signup */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* Signup-only fields */}
            {mode === "signup" && (
              <>
                <div className={styles.formGroup}>
                  <label htmlFor="firstName" className={styles.label}>
                    First Name
                  </label>
                  <input
                    type="text"
                    className={`${styles.input} ${
                      fieldErrors.firstName ? styles.inputError : ""
                    }`}
                    id="firstName"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.firstName && (
                    <div className={styles.fieldError}>
                      {fieldErrors.firstName}
                    </div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="lastName" className={styles.label}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    className={`${styles.input} ${
                      fieldErrors.lastName ? styles.inputError : ""
                    }`}
                    id="lastName"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.lastName && (
                    <div className={styles.fieldError}>
                      {fieldErrors.lastName}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Email field (autofocused on mount) */}
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <input
                ref={emailInputRef}
                type="email"
                className={`${styles.input} ${
                  fieldErrors.email ? styles.inputError : ""
                }`}
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
              {fieldErrors.email && (
                <div className={styles.fieldError}>{fieldErrors.email}</div>
              )}
            </div>

            {/* Password field + optional requirements hint */}
            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                className={`${styles.input} ${
                  fieldErrors.password ? styles.inputError : ""
                }`}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                disabled={isLoading}
                required
              />

              {showSignupPasswordHint && (
                <small className={styles.passwordHint}>
                  Password must be at least 8 characters, and include at least one
                  uppercase letter and one number.
                </small>
              )}

              {fieldErrors.password && (
                <div className={styles.fieldError}>{fieldErrors.password}</div>
              )}
            </div>

            {/* Signup-only fields: confirm + address + phone + profile image */}
            {mode === "signup" && (
              <>
                <div className={styles.formGroup}>
                  <label htmlFor="confirmPassword" className={styles.label}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className={`${styles.input} ${
                      fieldErrors.confirmPassword ? styles.inputError : ""
                    }`}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.confirmPassword && (
                    <div className={styles.fieldError}>
                      {fieldErrors.confirmPassword}
                    </div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="street" className={styles.label}>
                    Street
                  </label>
                  <input
                    type="text"
                    className={`${styles.input} ${
                      fieldErrors.street ? styles.inputError : ""
                    }`}
                    id="street"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.street && (
                    <div className={styles.fieldError}>{fieldErrors.street}</div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="city" className={styles.label}>
                    City
                  </label>
                  <input
                    type="text"
                    className={`${styles.input} ${
                      fieldErrors.city ? styles.inputError : ""
                    }`}
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.city && (
                    <div className={styles.fieldError}>{fieldErrors.city}</div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="state" className={styles.label}>
                    State
                  </label>
                  <select
                    className={`${styles.input} ${
                      fieldErrors.state ? styles.inputError : ""
                    }`}
                    id="state"
                    value={stateValue}
                    onChange={(e) => setStateValue(e.target.value)}
                    disabled={isLoading}
                    required
                  >
                    <option value="">Select a state</option>
                    <option value="AL">Alabama</option>
                    <option value="AK">Alaska</option>
                    <option value="AZ">Arizona</option>
                    <option value="AR">Arkansas</option>
                    <option value="CA">California</option>
                    <option value="CO">Colorado</option>
                    <option value="CT">Connecticut</option>
                    <option value="DE">Delaware</option>
                    <option value="DC">District Of Columbia</option>
                    <option value="FL">Florida</option>
                    <option value="GA">Georgia</option>
                    <option value="HI">Hawaii</option>
                    <option value="ID">Idaho</option>
                    <option value="IL">Illinois</option>
                    <option value="IN">Indiana</option>
                    <option value="IA">Iowa</option>
                    <option value="KS">Kansas</option>
                    <option value="KY">Kentucky</option>
                    <option value="LA">Louisiana</option>
                    <option value="ME">Maine</option>
                    <option value="MD">Maryland</option>
                    <option value="MA">Massachusetts</option>
                    <option value="MI">Michigan</option>
                    <option value="MN">Minnesota</option>
                    <option value="MS">Mississippi</option>
                    <option value="MO">Missouri</option>
                    <option value="MT">Montana</option>
                    <option value="NE">Nebraska</option>
                    <option value="NV">Nevada</option>
                    <option value="NH">New Hampshire</option>
                    <option value="NJ">New Jersey</option>
                    <option value="NM">New Mexico</option>
                    <option value="NY">New York</option>
                    <option value="NC">North Carolina</option>
                    <option value="ND">North Dakota</option>
                    <option value="OH">Ohio</option>
                    <option value="OK">Oklahoma</option>
                    <option value="OR">Oregon</option>
                    <option value="PA">Pennsylvania</option>
                    <option value="RI">Rhode Island</option>
                    <option value="SC">South Carolina</option>
                    <option value="SD">South Dakota</option>
                    <option value="TN">Tennessee</option>
                    <option value="TX">Texas</option>
                    <option value="UT">Utah</option>
                    <option value="VT">Vermont</option>
                    <option value="VA">Virginia</option>
                    <option value="WA">Washington</option>
                    <option value="WV">West Virginia</option>
                    <option value="WI">Wisconsin</option>
                    <option value="WY">Wyoming</option>
                  </select>
                  {fieldErrors.state && (
                    <div className={styles.fieldError}>{fieldErrors.state}</div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="zipcode" className={styles.label}>
                    Zip Code
                  </label>
                  <input
                    type="text"
                    className={`${styles.input} ${
                      fieldErrors.zipcode ? styles.inputError : ""
                    }`}
                    id="zipcode"
                    value={zipcode}
                    onChange={(e) => setZipcode(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.zipcode && (
                    <div className={styles.fieldError}>
                      {fieldErrors.zipcode}
                    </div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className={`${styles.input} ${
                      fieldErrors.phone ? styles.inputError : ""
                    }`}
                    id="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    disabled={isLoading}
                  />
                  {fieldErrors.phone && (
                    <div className={styles.fieldError}>{fieldErrors.phone}</div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="profileImage" className={styles.label}>
                    Profile Image URL
                  </label>
                  <input
                    type="text"
                    className={styles.input}
                    id="profileImage"
                    value={profileImage}
                    onChange={(e) => setProfileImage(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </>
            )}

            {/* General error area for server/network errors */}
            {error && (
              <div className={styles.error} role="alert">
                {error}
              </div>
            )}

            {/* Submit button label changes based on mode + loading state */}
            <button type="submit" className={styles.button} disabled={isLoading}>
              {isLoading
                ? mode === "login"
                  ? "Logging in..."
                  : "Signing up..."
                : mode === "login"
                ? "Login"
                : "Sign up"}
            </button>
          </form>

          {/* Toggle between login and signup modes */}
          <div className={styles.toggleWrapper}>
            {mode === "login" ? (
              <p className={styles.toggleText}>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  className={styles.toggleLink}
                  onClick={switchToSignup}
                  disabled={isLoading}
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p className={styles.toggleText}>
                Already have an account?{" "}
                <button
                  type="button"
                  className={styles.toggleLink}
                  onClick={switchToLogin}
                  disabled={isLoading}
                >
                  Log in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
