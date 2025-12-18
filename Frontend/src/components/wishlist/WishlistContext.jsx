import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  useState
} from "react";
import { useLoginModal } from "../login-modal/LoginModalContext";
import { getSessionTokenContent } from "../../utils/sessionStorageManager";

const WishlistContext = createContext();
const WishlistDispatchContext = createContext();

export function WishlistProvider({ children }) {
  const initialState = { items: [] };
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { showLogin } = useLoginModal();

  // Track the current user for persisting wishlist per user
  const [userKey, setUserKey] = useState(null);

  const getUserKeyFromToken = () => {
    const tokenContent = getSessionTokenContent();
    if (!tokenContent) return null;

    try {
      const decoded = JSON.parse(tokenContent);
      return decoded?.sub || null;
    } catch {
      return null;
    }
  };

  const storageKey = useMemo(() => {
    if (!userKey) return null;
    return `wishlist:${userKey}`;
  }, [userKey]);

  const loadWishlistForUser = (nextUserKey) => {
    setUserKey(nextUserKey);

    if (!nextUserKey) {
      dispatch({ type: "clear" });
      return;
    }

    try {
      const raw = localStorage.getItem(`wishlist:${nextUserKey}`);
      const parsed = raw ? JSON.parse(raw) : [];
      dispatch({ type: "hydrate", items: Array.isArray(parsed) ? parsed : [] });
    } catch {
      dispatch({ type: "hydrate", items: [] });
    }
  };

  // On initial mount, if user is already logged in, hydrate their wishlist
  useEffect(() => {
    const currentUser = getUserKeyFromToken();
    if (currentUser) {
      loadWishlistForUser(currentUser);
    }
  }, []);

  // Persist wishlist whenever it changes (only when logged in)
  useEffect(() => {
    if (!storageKey) return;

    try {
      localStorage.setItem(storageKey, JSON.stringify(state.items));
    } catch {}
  }, [state.items, storageKey]);

  // Adds a product to the wishlist
  const addToWishlist = (product) => {
    const isLoggedIn = !!sessionStorage.getItem("token");
    if (!isLoggedIn) {
      showLogin("Please log in to continue.");
      return "login_required";
    }

    const normalizedProduct = {
      ...product,
      productId: product.productId ?? product.id
    };

    const alreadyInWishlist = state.items.some(
      (i) => i.productId === normalizedProduct.productId
    );

    if (alreadyInWishlist) {
      return "duplicate";
    }

    dispatch({ type: "add", product: normalizedProduct });
    return "added";
  };

  const removeFromWishlist = (id) => {
    dispatch({ type: "remove", id });
  };

  const clearWishlist = () => {
    dispatch({ type: "clear" });
    setUserKey(null);
  };

  return (
    <WishlistContext.Provider value={state}>
      <WishlistDispatchContext.Provider
        value={{
          addToWishlist,
          removeFromWishlist,
          clearWishlist,
          loadWishlistForUser
        }}
      >
        {children}
      </WishlistDispatchContext.Provider>
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return {
    wishlist: useContext(WishlistContext),
    ...useContext(WishlistDispatchContext)
  };
}

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "hydrate":
      return { ...state, items: action.items };

    case "add":
      if (state.items.some((i) => i.productId === action.product.productId)) {
        return state;
      }
      return { ...state, items: [...state.items, action.product] };

    case "remove":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.id)
      };

    case "clear":
      return { ...state, items: [] };

    default:
      return state;
  }
};
