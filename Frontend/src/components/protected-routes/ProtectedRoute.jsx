import { useEffect } from "react";
import { getSessionTokenContent } from "../../utils/sessionStorageManager";
import { useLoginModal } from "../login-modal/LoginModalContext";

const ProtectedRoute = ({ children, message }) => {
  const tokenContent = getSessionTokenContent();
  const { showLogin } = useLoginModal();

  useEffect(() => {
    if (!tokenContent) {
      showLogin(message);
    }
  }, [tokenContent, message, showLogin]);

  if (!tokenContent) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
