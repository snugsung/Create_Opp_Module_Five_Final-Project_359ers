import { useState, useEffect } from 'react';
import HttpHelper from '../../utils/HttpHelper';
import { setSessionToken } from '../../utils/sessionStorageManager';
import styles from './LoginModal.module.css';
import {useCart} from "../../context/CartContext";
/**
 * @name LoginModal
 * @description Modal component for user login
 * @param {Function} onClose - Callback function to close the modal
 * @param {Function} onLoginSuccess - Callback function called after successful login
 * @return component
 */
const LoginModal = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const {reloadCartFromServer} = useCart();
  const [mode, setMode] = useState("login");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [address, setAddress] = useState("");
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
    setAddress("");
    setPhone("");
    setProfileImage("");
    setError("");
    setFieldErrors({});
  };

  const switchToLogin = ()=> {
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
      errors.lastName= "Last name is required.";
    }

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = "Please enter a valid email address"
    }

    if (!password) {
      errors.password = "Password is required.";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters long.";
    } else if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      errors.password = "Password must include at least one uppercase letter and one number.";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match.";
    }

    if (!address.trim()) {
      errors.address = "Address is required.";
    }

    if (!phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9\-\+\s()]+$/.test(phone)) {
      errors.phone = "Please enter a valid phone number.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setIsLoading(true);
    

    try {
      if (mode === "login") {
      const response = await HttpHelper('/login', 'POST', {
        email,
        password
      });

      if (!response.ok) {
        const errorData = await response.json();
        setError(errorData.message || 'Login failed. Please check your credentials.');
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
        setError('Login failed. No token received.');
        setIsLoading(false);
      }
    } else {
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
        address,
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
        onClose();
      } else {
        setError("Signup succeeded but no token was returned.");
        setIsLoading(false);
      }
    }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h5 className={styles.title}>{mode === "login" ? "Login" : "Sign Up"}</h5>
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
                  <label htmlFor='firstName' className={styles.label}>
                    First Name
                  </label>
                  <input
                    type='text'
                    className={styles.input}
                    id='firstName'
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
                  <label htmlFor='lastName' className={styles.label}>
                    Last Name
                  </label>
                  <input
                    type='text'
                    className={styles.input}
                    id='lastName'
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
              <label htmlFor='email' className={styles.label}>
                Email Address
              </label>
              <input
               type='email'
               className={styles.input}
               id='email'
               value={email}
               onChange={(e) => setEmail(e.target.value)}
               required
               disabled={isLoading}
              />
              {fieldErrors.email && (
                <div className={styles.fieldError}>
                  {fieldErrors.email}
                </div>  
              )} 
            </div>

            <div className={styles.formGroup}>
              <label htmlFor='password' className={styles.label}>
                Password
              </label>
              <input
                type='password'
                className={styles.input}
                id='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />

              <small className={styles.passwordHint}>
                Password must be at least 8 characters, and include at least 
                one uppercase letter and one number.  
              </small>  
              {fieldErrors.password && (
                <div className={styles.fieldError}>
                  {fieldErrors.password}
                </div>
              )}
            </div>  

                {mode === "signup" && (
                  <>
                    <div className={styles.formGroup}>
                      <label
                        htmlFor='confirmPassword'
                        className={styles.label}
                      >
                      Confirm Password  
                      </label>  
                      <input
                        type='password'
                        className={styles.input}
                        id='confirmPassword'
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
                      <label htmlFor='address' className={styles.label}>
                        Address
                      </label>
                      <input
                        type="text"
                        className={styles.input}
                        id='address'
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        disabled={isLoading}
                        required
                      />
                      {fieldErrors.address && (
                        <div className={styles.fieldError}>
                          {fieldErrors.address}
                        </div>  
                      )}  
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor='phone' className={styles.label}>
                        Phone Number
                      </label>
                      <input
                        type='tel'
                        className={styles.input}
                        id='phone'
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                      {fieldErrors.phone &&(
                        <div className={styles.fieldError}>
                          {fieldErrors.phone}
                        </div>  
                      )}  
                    </div>

                    <div className={styles.formGroup}>
                      <label
                        htmlFor='profileImage'
                        className={styles.label}>
                          Profile Image URL
                        </label>
                        <input
                          type='text'
                          className={styles.input}
                          id='profileImage'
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
                  type='submit'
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
                  type='button'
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
                  type='button'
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
