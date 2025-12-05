import { createContext, useContext, useReducer } from "react";

const WishlistContext = createContext();

const WishlistDispatchContext = createContext();

export function WishlistProvider({ children }) {
  const initialState = {
    items: [],
  };

  const [state, dispatch] = useReducer(wishlistReducer, initialState);

  return (
    <WishlistContext.Provider value={state}>
      <WishlistDispatchContext.Provider value={dispatch}>
        {children}
      </WishlistDispatchContext.Provider>
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const dispatch = useContext(WishlistDispatchContext);
  const wishlist = useContext(WishlistContext);

  const addToWishlist = (product) => {
    dispatch({ type: "add", product });
  };
  const removeFromWishlist = (id) => {
    dispatch({ type: "remove", id });
  };
  return { wishlist, addToWishlist, removeFromWishlist };
}

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case "add":
      if (state.items.some((i) => i.id === action.product.id)) {
        return state;
      }
      return {
        ...state,
        items: [...state.items, action.product],
      };

    case "remove":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.id),
      };
    default:
      return state;
  }
};
