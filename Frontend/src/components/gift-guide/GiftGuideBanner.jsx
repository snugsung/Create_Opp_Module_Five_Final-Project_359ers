import { useNavigate } from "react-router-dom";
import Styles from "./GiftGuideBanner.module.css";

const GiftGuideBanner = () => {
  const navigate = useNavigate();
  const QUIZ_PATH = "/gift-guide-quiz";

  const handleClick = () => navigate(QUIZ_PATH);

  return (
    <div onClick={handleClick} className={Styles.banner}>
      <h2>Take our Gift Guide Quiz!</h2>
    </div>
  );
};
export default GiftGuideBanner;
