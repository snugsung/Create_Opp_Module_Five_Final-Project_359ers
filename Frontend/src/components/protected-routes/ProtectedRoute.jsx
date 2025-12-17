import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getSessionTokenContent } from "../../utils/sessionStorageManager";
import { useLoginModal } from "../login-modal/LoginModalContext";

const ProtectedRoute = ({ children, message, suppressModal = false }) => {
  const tokenContent = getSessionTokenContent();
  const { showLogin } = useLoginModal();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!tokenContent) {
      if (suppressModal) {
        if (location.pathname !== "/") {
          navigate("/", { replace: true });
        }
        return;
      }

      showLogin(message, () => {
        navigate(location.pathname, { replace: true });
      });

      if (location.pathname !== "/") {
        navigate("/", { replace: true });
      }
    }
  }, [
    tokenContent,
    suppressModal,
    message,
    showLogin,
    navigate,
    location.pathname
  ]);

  if (!tokenContent) {
    return null;
  }

  return children;
};

export default ProtectedRoute;
