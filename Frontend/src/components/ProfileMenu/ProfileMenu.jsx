// src/components/header/ProfileMenu.jsx
import { useState, useEffect, useRef } from "react";
import styles from "./ProfileMenu.module.css";
import { getCurrentUser } from "../../services/UserService";

const ProfileMenu = ({ userEmail, onClose, onLogout, navigate }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef(null);

  const handleViewPurchases = () => {
    navigate("/purchase-history");
    onClose();
  };

  // Fetch user data when component mounts
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = await getCurrentUser();
        setUserData(user);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  if (loading) {
    return (
      <div className={styles.overlay}>
        <div className={styles.menu} ref={menuRef}>
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.menu} ref={menuRef}>
        <div className={styles.header}>
          <button className={styles.closeButton} onClick={onClose}>
            &times;
          </button>
          <h2 className={styles.title}>Profile</h2>
        </div>

        <div className={styles.content}>
          {/* User Name */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Full Name</h3>
            <div className={styles.infoCard}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>First Name:</span>
                <span className={styles.infoValue}>
                  {userData?.firstName || "Not provided"}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Last Name:</span>
                <span className={styles.infoValue}>
                  {userData?.lastName || "Not provided"}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Contact Information</h3>
            <div className={styles.infoCard}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Email:</span>
                <span className={styles.infoValue}>{userEmail}</span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Phone:</span>
                <span className={styles.infoValue}>
                  {userData?.phoneNumber || "Not provided"}
                </span>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Address</h3>
            <div className={styles.infoCard}>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Street:</span>
                <span className={styles.infoValue}>
                  {userData?.street || "Not provided"}
                </span>
              </div>
              {userData?.street2 && (
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Street 2:</span>
                  <span className={styles.infoValue}>{userData.street2}</span>
                </div>
              )}
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>City:</span>
                <span className={styles.infoValue}>
                  {userData?.city || "Not provided"}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>State:</span>
                <span className={styles.infoValue}>
                  {userData?.state || "Not provided"}
                </span>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Zip Code:</span>
                <span className={styles.infoValue}>
                  {userData?.zipcode || "Not provided"}
                </span>
              </div>
            </div>
          </div>

          {/* Profile Image (if available) */}
          {userData?.profileImage && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>Profile Image</h3>
              <div className={styles.profileImageContainer}>
                <img
                  src={userData.profileImage}
                  alt="Profile"
                  className={styles.profileImage}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.editButton}>Edit Profile</button>
            <button className={styles.purchasesButton} onClick={handleViewPurchases}>
              View Past Purchases
            </button>
            <button className={styles.logoutButton} onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileMenu;