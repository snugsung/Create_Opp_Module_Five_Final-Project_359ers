import styles from "./Footer.module.css";

/**
 * Footer component for the 359sports site.
 *
 * Displays a centered copyright line with the current year.
 *
 * Features:
 * - Automatically updates the displayed year.
 * - Reusable across all pages of the application.
 *
 * @component
 * @returns {JSX.Element} A footer element rendered at the bottom of the page.
 */

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles["footer-style-4"]}>
      &copy; {year} 359sports
    </footer>
  );
};

export default Footer;
