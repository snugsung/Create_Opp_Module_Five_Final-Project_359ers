import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const CartDispatchContext = createContext();

export function CartProvider({ children }) {
  const initialProducts = {
    products: [
      {
        id: 1,
        title: "Sport Shoes",
        price: 49.99,
        description: "Sporty shoes for sporty people",
        quantity: 2,
        image: "/images/running2.webp",
      },
      {
        id: 2,
        title: "Sport Shorts",
        price: 39.99,
        description: "Sporty shorts for sporty people",
        quantity: 5,
        image: "/images/football2.webp",
      },
    ],
    setProducts: () => {},
  };
  const [state, dispatch] = useReducer(cartReducer, initialProducts);

  return (
    <CartContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCartDispatch must be used within a CartProvider");
  }
  return context;
}

export function useCartDispatch() {
  return useContext(CartDispatchContext);
}

function cartReducer(state, action) {
  switch (action.type) {
    case "delete": {
      return {
        ...state,
        products: state.products.filter(
          (product) => product.title !== action.product.title
        ),
      };
    }
    case "add": {
      return {
        ...state,
        products: [...state.products, action.product],
      };
    }
    case "updateQty":
      return {
        ...state,
        products: state.products.map((product) =>
          product.title === action.product
            ? { ...product, quantity: action.quantity }
            : product
        ),
      };
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}
