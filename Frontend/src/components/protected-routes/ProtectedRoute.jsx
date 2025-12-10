import { useEffect, useState } from "react";
import { getSessionTokenContent } from "../../utils/sessionStorageManager";
import { useLoginModal } from "../login-modal/LoginModalContext";

const ProtectedRoute = ({ children, message }) => {
  const tokenContent = getSessionTokenContent();
  const { showLogin } = useLoginModal();
  const [hasShownLoginAttempt, setHasShownLoginAttempt] = useState(false);

  useEffect(() => {
    if (!tokenContent && !hasShownLoginAttempt) {
      showLogin(message);
      setHasShownLoginAttempt(true);
    }
    if (tokenContent && hasShownLoginAttempt) {
      setHasShownLoginAttempt(false);
    }
  }, [tokenContent, message, showLogin, hasShownLoginAttempt]);

  if (!tokenContent) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
