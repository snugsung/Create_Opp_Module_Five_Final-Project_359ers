import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { api } from "../utils/api";
import { logNetworkError, createUserFriendlyError } from "../utils/errorLogger";

const CartContext = createContext(null);

const hasToken = () => !!sessionStorage.getItem("token");

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // Derived cart total that updates any time cartItems changes (add/remove/update qty)
  const cartTotal = useMemo(() => {
    return cartItems.reduce((sum, item) => {
      const price = Number(item.price ?? 79.99);
      const qty = Number(item.quantity ?? 0);
      return sum + price * qty;
    }, 0);
  }, [cartItems]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Loads the cart from the server using the same api helper used elsewhere
  const reloadCartFromServer = useCallback(async () => {
    try {
      if (!hasToken()) {
        setCartItems([]);
        return;
      }
      const data = await api.get("/api/cart");
      setCartItems(data || []);
    } catch (err) {
      logNetworkError(err, "CartContext reloadCartFromServer");
      setError(createUserFriendlyError(err));
    }
  }, []);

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
          // Merge to prevent losing UI fields if the server response is a skinny DTO
          return prev.map((item) =>
            item.productId === serverItem.productId
              ? { ...item, ...serverItem }
              : item
          );
        }
        return [...prev, serverItem];
      });
    } catch (err) {
      logNetworkError(err, "CartContext addToCart");
      setError(createUserFriendlyError(err));
    }
  }, []);

  const removeFromCart = useCallback(
    async (cartItemId) => {
      if (!hasToken()) {
        setError("You must be logged in to modify your cart.");
        return;
      }

      // Optimistically update UI so totals update immediately
      setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));

      try {
        await api.delete(`/api/cart/items/${cartItemId}`);
        // Re-sync with server truth so it persists across navigation
        await reloadCartFromServer();
      } catch (err) {
        logNetworkError(err, "CartContext removeFromCart");
        setError(createUserFriendlyError(err));
        await reloadCartFromServer();
      }
    },
    [reloadCartFromServer]
  );

  const clearCart = () => {
    setCartItems([]);
  };

  // Updates cartItems immediately so cartCount/header badge updates right away
  const setCartItemQuantityLocal = useCallback((cartItemId, newQty) => {
    const qty = Number(newQty);
    if (!Number.isFinite(qty)) return;

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === cartItemId ? { ...item, quantity: qty } : item
      )
    );
  }, []);

  // Tries multiple backend shapes so we don't "snap back" after reloadCartFromServer
  const persistQuantityToServer = useCallback(async (cartItemId, qty) => {
    const id = String(cartItemId);

    // Most common: PATCH /api/cart/items/{id} with { quantity }
    try {
      await api.patch(`/api/cart/items/${id}`, { quantity: qty });
      return;
    } catch (err) {
      // If PATCH isn't supported or route differs, try fallbacks.
      const status = err?.status;

      // Only attempt fallbacks for "method/route/body" type failures
      // (Still safe to attempt for other statuses, but this keeps logs cleaner.)
      if (![0, 400, 404, 405, 415].includes(status)) {
        throw err;
      }

      // Fallback 1: PUT /api/cart/items/{id} with { quantity }
      try {
        await api.put(`/api/cart/items/${id}`, { quantity: qty });
        return;
      } catch (err2) {
        const status2 = err2?.status;
        if (![0, 400, 404, 405, 415].includes(status2)) {
          throw err2;
        }

        // Fallback 2: PUT /api/cart/items with { id, quantity }
        // Some backends use an UpdateCartItem DTO posted/put to the collection route.
        await api.put("/api/cart/items", { id: cartItemId, quantity: qty });
      }
    }
  }, []);

  const updateCartItemQuantity = useCallback(
    async (cartItemId, newQty) => {
      if (!hasToken()) {
        setError("You must be logged in to modify your cart.");
        return;
      }

      const qty = Number(newQty);
      if (!Number.isFinite(qty)) return;

      if (qty <= 0) {
        return removeFromCart(cartItemId);
      }

      // Optimistically update UI so totals update immediately
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: qty } : item
        )
      );

      try {
        // Persist quantity change (with fallbacks for PATCH/PUT differences)
        await persistQuantityToServer(cartItemId, qty);

        // Always re-fetch server cart so updated values persist across navigation
        await reloadCartFromServer();
      } catch (err) {
        logNetworkError(err, "CartContext updateCartItemQuantity");
        setError(createUserFriendlyError(err));

        // Re-sync (may revert UI, but reflects server truth on failure)
        await reloadCartFromServer();
      }
    },
    [removeFromCart, reloadCartFromServer, persistQuantityToServer]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        cartCount,
        cartTotal,
        loading,
        error,
        addToCart,
        setCartItemQuantityLocal,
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
