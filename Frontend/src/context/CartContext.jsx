import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { api } from "../utils/api";
import { logNetworkError, createUserFriendlyError } from "../utils/errorLogger";

const CartContext = createContext(null);

const hasToken = () => !!sessionStorage.getItem("token");

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initCart = async () => {
      setLoading(true);
      setError(null);

      try {
        if (hasToken()) {
          const data = await api.get("/api/cart");
          setCartItems(data || []);
        } else {
          setCartItems([]);
        }
      } catch (err) {
        logNetworkError(err, "CartContext initCart");
        setError(createUserFriendlyError(err));
      } finally {
        setLoading(false);
      }
    };

    initCart();
  }, []);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    const qty = Math.max(1, quantity);

    if (!hasToken()) {
      setError("You must be logged in to add items to your cart.");
      return;
    }

    try {
      const serverItem = await api.post("/api/cart/items", {
        productId,
        quantity: qty,
      });

      setCartItems((prev) => {
        const existing = prev.find(
          (item) => item.productId === serverItem.productId
        );
        if (existing) {
          return prev.map((item) =>
            item.productId === serverItem.productId ? serverItem : item
          );
        }
        return [...prev, serverItem];
      });
    } catch (err) {
      logNetworkError(err, "CartContext addToCart");
      setError(createUserFriendlyError(err));
    }
  }, []);

  const removeFromCart = useCallback(async (cartItemId) => {
    if (!hasToken()) {
      setError("You must be logged in to modify your cart.");
      return;
    }

    try {
      await api.delete(`/api/cart/items/${cartItemId}`);

      setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
    } catch (err) {
      logNetworkError(err, "CartContext removeFromCart");
      setError(createUserFriendlyError(err));
    }
  }, []);

  const clearCart = () => {
    setCartItems([]);
  };

  const reloadCartFromServer = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/cart`, {
        method: "GET",
        headers: authHeaders(),
      });
      if (!res.ok) throw new Error("Unable to load cart");
      const data = await res.json();
      setCartItems(data || []);
    } catch (err) {
      console.error("Failed to reload cart:", err);
      setError("Failed to load cart");
    }
  }, [BASE_URL]);

  const updateCartItemQuantity = useCallback(
    async (cartItemId, newQty) => {
      if (newQty <= 0) {
        return removeFromCart(cartItemId);
      }

      try {
        await api.patch(`/api/cart/items/${String(cartItemId)}`, {
          quantity: newQty,
        });
        reloadCartFromServer();
      } catch (err) {
        logNetworkError(err, "CartContext updateCartItemQuantity");
        setError(createUserFriendlyError(err));
      }
    },
    [removeFromCart, setCartItems, setError]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartCount,
        loading,
        error,
        addToCart,
        updateCartItemQuantity,
        removeFromCart,
        clearCart,
        reloadCartFromServer,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside a CartProvider");
  return ctx;
};
