import { createContext, useContext, useState } from "react";

const LoginModalContext = createContext();

export const LoginModalProvider = ({ children }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginModalMsg, setLoginModalMsg] = useState("");
  const [postLoginAction, setPostLoginAction] = useState(null);

  const showLogin = (message = "", action = null) => {
    setLoginModalMsg(message);
    setPostLoginAction(() => action); 
    setShowLoginModal(true);
  };

  const hideLogin = () => {
    setShowLoginModal(false);
    setLoginModalMsg("");
    setPostLoginAction(null);
  };

  const runPostLoginAction = () => {
    if (typeof postLoginAction === "function") {
      const actionToRun = postLoginAction;
      setPostLoginAction(null);
      setLoginModalMsg("");
      actionToRun();
    }
  };

  return (
    <LoginModalContext.Provider
      value={{
        showLoginModal,
        loginModalMsg,
        showLogin,
        hideLogin,
        runPostLoginAction,
      }}
    >
      {children}
    </LoginModalContext.Provider>
  );
};

export const useLoginModal = () => useContext(LoginModalContext);
