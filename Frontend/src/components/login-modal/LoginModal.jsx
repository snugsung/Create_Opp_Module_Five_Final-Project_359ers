import { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import HttpHelper from "../../utils/HttpHelper";
import {
  logNetworkError,
  createUserFriendlyError,
} from "../../utils/errorLogger";
import { setSessionToken } from "../../utils/sessionStorageManager";
import styles from "./LoginModal.module.css";

/**
 * @name LoginModal
 * @description Modal component for user login
 * @param {Function} onClose - Callback function to close the modal
 * @param {Function} onLoginSuccess - Callback function called after successful login
 * @return component
 */
const LoginModal = ({ onClose, onLoginSuccess, message }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { reloadCartFromServer } = useCart();
  const [mode, setMode] = useState("login");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [stateValue, setStateValue] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [phone, setPhone] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // Disable body scroll while the modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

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
  };

  const switchToLogin = () => {
    setMode("login");
    resetForm();
  };

  const switchToSignup = () => {
    setMode("signup");
    resetForm();
  };

  const validateSignup = () => {
    const errors = {};

    if (!firstName.trim()) {
      errors.firstName = "First name is required.";
    }
    if (!lastName.trim()) {
      errors.lastName = "Last name is required.";
    }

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

    if (!street.trim()) {
      errors.street = "Street is required.";
    }
    if (!city.trim()) {
      errors.city = "City is required.";
    }
    if (!stateValue.trim()) {
      errors.state = "State is required.";
    }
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
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    setIsLoading(true);

    try {
      if (mode === "login") {
        const response = await HttpHelper("/login", "POST", {
          email,
          password,
        }); // Check for non-200 status codes first
        if (!response.ok) {
          const errorData = await response.json();
          setError(
            errorData.message || "Login failed. Please check your credentials."
          );
          setIsLoading(false);
          return;
        }

        const data = await response.json();

        if (data.token) {
          setSessionToken(data.token);
          await reloadCartFromServer();

          setIsLoading(false);
          if (onLoginSuccess) {
            onLoginSuccess();
          }
          onClose();
        } else {
          // Fallback error if token is missing but response was successful
          setError("Login failed. No token received.");
          setIsLoading(false);
        }
      } else {
        // START of ELSE (SIGNUP) BLOCK
        const isValid = validateSignup();
        if (!isValid) {
          setIsLoading(false);
          return;
        }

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

        if (!response.ok) {
          const errorData = await response.json();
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
          if (onLoginSuccess) {
            onLoginSuccess();
          }
          onClose(); // Close modal after successful signup
        } else {
          // Fallback error if token is missing but response was successful
          setError(
            "Signup successful, but failed to receive authentication token."
          );
          setIsLoading(false);
        }
      } // END of ELSE SIGNUP BLOCK
    } catch (err) {
      logNetworkError(err, "LoginModal handleSubmit");
      setError(createUserFriendlyError(err));
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h5 className={styles.title}>
            {mode === "login" ? "Login" : "Sign Up"}
          </h5>
          <button
            className={styles.closeButton}
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <div className={styles.body}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {mode === "signup" && (
              <>
                <div className={styles.formGroup}>
                  <label htmlFor="firstName" className={styles.label}>
                    First Name
                  </label>
                  <input
                    type="text"
                    className={styles.input}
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
                    className={styles.input}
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

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <input
                type="email"
                className={styles.input}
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

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <input
                type="password"
                className={styles.input}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />

              <small className={styles.passwordHint}>
                Password must be at least 8 characters, and include at least one
                uppercase letter and one number.
              </small>
              {fieldErrors.password && (
                <div className={styles.fieldError}>{fieldErrors.password}</div>
              )}
            </div>

            {mode === "signup" && (
              <>
                <div className={styles.formGroup}>
                  <label htmlFor="confirmPassword" className={styles.label}>
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    className={styles.input}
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
                    className={styles.input}
                    id="street"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    disabled={isLoading}
                    required
                  />
                  {fieldErrors.street && (
                    <div className={styles.fieldError}>
                      {fieldErrors.street}
                    </div>
                  )}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="city" className={styles.label}>
                    City
                  </label>
                  <input
                    type="text"
                    className={styles.input}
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
                    className={styles.input}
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
                    className={styles.input}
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
                    className={styles.input}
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
                  {fieldErrors.profileImage && (
                    <div className={styles.fieldError}>
                      {fieldErrors.profileImage}
                    </div>
                  )}
                </div>
              </>
            )}

            {error && (
              <div className={styles.error} role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className={styles.button}
              disabled={isLoading}
            >
              {isLoading
                ? mode === "login"
                  ? "Logging in..."
                  : "Signing up..."
                : mode === "login"
                ? "Login"
                : "Sign up"}
            </button>
          </form>
          {/* Toggle between login and signup */}
          <div className={styles.toggleWrapper}>
            {mode === "login" ? (
              <>
                <p>Don't have an account?</p>
                <button
                  type="button"
                  className={styles.toggleButton}
                  onClick={switchToSignup}
                  disabled={isLoading}
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                <p> Already have an account?</p>
                <button
                  type="button"
                  className={styles.toggleButton}
                  onClick={switchToLogin}
                  disabled={isLoading}
                >
                  Log in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
