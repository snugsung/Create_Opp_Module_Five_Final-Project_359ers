import { createContext, useContext, useState } from "react";

const LoginModalContext = createContext();

export const LoginModalProvider = ({ children }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginModalMsg, setLoginModalMsg] = useState("");

  const showLogin = (message) => {
    setLoginModalMsg(message);
    setShowLoginModal(true);
  };

  const hideLogin = () => {
    setShowLoginModal(false);
    setLoginModalMsg("");
  };

  return (
    <LoginModalContext.Provider
      value={{ showLoginModal, loginModalMsg, showLogin, hideLogin }}
    >
      {children}
    </LoginModalContext.Provider>
  );
};

export const useLoginModal = () => useContext(LoginModalContext);
