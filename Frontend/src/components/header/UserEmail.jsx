// src/components/header/UserEmail.jsx
import styles from "./UserEmail.module.css";

const UserEmail = ({ isLoggedIn, userEmail, onProfileClick }) => {
  if (!isLoggedIn) return <></>;
  
  return (
    <div className={styles.userEmailContainer}>
      <span 
        className={styles.userEmailText}
        onClick={onProfileClick}
      >
        {userEmail}
      </span>
      <button 
        className={styles.cogButton}
        onClick={onProfileClick}
        aria-label="Profile Settings"
      >
        <i className="bi bi-gear"></i>
      </button>
    </div>
  );
}

export default UserEmail;