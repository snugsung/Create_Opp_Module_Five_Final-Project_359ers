import { useEffect } from "react";
import { getSessionTokenContent } from "../../utils/sessionStorageManager";
import { useLoginModal } from "../login-modal/LoginModalContext";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children, message }) => {
  const tokenContent = getSessionTokenContent();
  const { showLogin } = useLoginModal();
  const navigate = useNavigate();

  useEffect(() => {
    if (!tokenContent) {
      showLogin(message);
      navigate("/", { replace: true });
    }
  }, [tokenContent, message, showLogin, navigate]);

  if (!tokenContent) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
