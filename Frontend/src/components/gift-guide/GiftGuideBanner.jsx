import { useNavigate } from "react-router-dom";

import styles from "./GiftGuideBanner.module.css";

const GiftGuideBanner = () => {
  const navigate = useNavigate();
  const QUIZ_PATH = "/gift-guide-quiz";

  const handleBannerClick = () => {
    navigate("/gift-guide-quiz");
  };

  return (
    <div onClick={handleBannerClick} className={styles.banner}>
      <h2>Take our Gift Guide Quiz!</h2>
    </div>
  );
};
export default GiftGuideBanner;
