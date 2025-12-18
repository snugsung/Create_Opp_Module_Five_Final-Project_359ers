import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./ErrorPage.module.css";

const ErrorPage = ({ code: codeProp }) => {
  const navigate = useNavigate();
  const params = useParams();

  const code = useMemo(() => {
    const raw = codeProp ?? params.code;
    const n = Number(raw);

    if (!Number.isFinite(n)) return 500;

    const isValidHttpStatus = n >= 400 && n <= 599;
    return isValidHttpStatus ? n : 500;
  }, [codeProp, params.code]);

  const copy = useMemo(() => {
    switch (code) {
      case 404:
        return {
          title: "404",
          subtitle: "Page Not Found",
          body: "Sorry, we don't sell lip gloss here.",
          imageSrc: "/images/404.png",
          imageAlt: "404: Not Found"
        };
      case 403:
        return {
          title: "403",
          subtitle: "Forbidden",
          body: "You’re not allowed in this locker room.",
          imageSrc: "/images/403.png",
          imageAlt: "403: Forbidden"
        };
      case 500:
      default:
        return {
          title: String(code),
          subtitle: "Internal Server Error.",
          body: "Give it another shot.",
          imageSrc: "/images/503.png",
          imageAlt: "500: Server Error"
        };
    }
  }, [code]);

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Header bar */}
        {styles.header && (
          <div className={styles.header}>
            <div className={styles.headerTitle}>359sports</div>
          </div>
        )}

        {/* Layout container */}
        <div className={styles.body}>
          <h1 className={styles.code}>{copy.title}</h1>
          <div className={styles.subtitle}>{copy.subtitle}</div>
          <p className={styles.message}>{copy.body}</p>

          <img
            src={copy.imageSrc}
            alt={copy.imageAlt}
            className={styles.image}
          />

          <div className={styles.actions}>
            <button className={styles.primary} onClick={() => navigate("/")}>
              Back to Home
            </button>
            <button className={styles.secondary} onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
