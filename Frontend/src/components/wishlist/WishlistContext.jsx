import { createContext, useContext, useReducer } from "react";
import { useLoginModal } from "../login-modal/LoginModalContext";

const WishlistContext = createContext();
const WishlistDispatchContext = createContext();

export function WishlistProvider({ children }) {
  const initialState = { items: [] };
  const [state, dispatch] = useReducer(wishlistReducer, initialState);
  const { showLogin } = useLoginModal();

  const addToWishlist = (product) => {
    const isLoggedIn = !!sessionStorage.getItem("token");
    if (!isLoggedIn) {
      showLogin("Please log in to continue.");
      return;
    }

    dispatch({
      type: "add",
      product: {
        ...product,
        productId: product.productId ?? product.id,
      },
    });
  };

  const removeFromWishlist = (id) => {
    dispatch({ type: "remove", id });
  };

  return (
    <WishlistContext.Provider value={state}>
      <WishlistDispatchContext.Provider
        value={{ addToWishlist, removeFromWishlist }}
      >
        {children}
      </WishlistDispatchContext.Provider>
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return {
    wishlist: useContext(WishlistContext),
    ...useContext(WishlistDispatchContext),
  };
}

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "add":
      if (state.items.some((i) => i.productId === action.product.productId)) {
        return state;
      }
      return { ...state, items: [...state.items, action.product] };

    case "remove":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.id),
      };

    default:
      return state;
  }
};
