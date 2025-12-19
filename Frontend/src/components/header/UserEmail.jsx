import styles from "./UserEmail.module.css";

const UserEmail = ({ isLoggedIn, userEmail }) => {
  return (isLoggedIn ? <div className={styles.lightBlue}>{userEmail}</div> : <></>);
}

export default UserEmail;