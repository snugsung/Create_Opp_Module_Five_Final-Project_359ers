import { createContext, useContext, useEffect, useState, useCallback } from "react"

const CartContext = createContext(null);

const BASE_URL = "http://localhost:8085";


const authHeaders = () => {
    const token = sessionStorage.getItem("token");
    return token
        ? {Authorization: `Bearer ${token}`, "Content-Type": "application/json"}
        : { "Content-Type": "application/json"};
}

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const hasToken = () => !!sessionStorage.getItem("token");

    useEffect(() => {
        const initCart = async () => {
            setLoading(true);
            setError(null);

            try {
                if (hasToken()) {
                    const res = await fetch(`${BASE_URL}/api/cart`, {
                        method: "GET",
                        headers: authHeaders(),
                    });

                    if (!res.ok) throw new Error("Unable to load cart");

                    const data = await res.json();
                    setCartItems(data || []);
                } else {

                    setCartItems([]);
                }
            } catch (err) {
                console.error(err);
                setError("Failed to load cart");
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
            const res = await fetch (`${BASE_URL}/api/cart/items`, {
                method: "POST",
                headers: authHeaders(),
                body: JSON.stringify({ productId, quantity: qty}),
            });

            if (!res.ok) throw new Error("Unable to add item to cart");

            const serverItem = await res.json();

            setCartItems((prev) => {
                const existing = prev.find((item) => item.productId === serverItem.productId);
                if (existing) {
                    return prev.map((item) =>
                    item.productId === serverItem.productId ? serverItem : item
                 );
                }
                return [...prev, serverItem];
            });
        } catch (err) {
            console.error(err);
            setError("Failed to add item");
        }
    }, []);

    const updateCartItemQuantity = useCallback(
        async (cartItemId, productId, newQty) => {
            if (!hasToken()) {
                setError("You must be logged in to modify your cart.");
                return;
            }

            if (newQty <= 0) {
                return removeFromCart(cartItemId, productId);
            }

            try {
                const res = await fetch(`${BASE_URL}/api/cart/items/${cartItemId}`, {
                    method: "PATCH",
                    headers: authHeaders(),
                    body: JSON.stringify({ quantity: newQty }),
                });

                if (!res.ok && res.status !== 204) throw new Error("Unable to update item");

                setCartItems((prev) =>
                prev.map((item) =>
                item.id === cartItemId ? { ...item, quantity: newQty} : item
            )
        );
    } catch (err) {
        console.error(err);
        setError("Failed to update item");
    }
   }, []);

   const removeFromCart = useCallback(
    async (cartItemId, productId) => {
        if (!hasToken()) {
            setError("You must be logged in to modify your cart.");
            return;
        }

        try {
            await fetch(`${BASE_URL}/api/cart/items/${cartItemId}`, {
                method: "DELETE",
                headers: authHeaders(),
            });

            setCartItems((prev) =>
            prev.filter((item) => item.id !== cartItemId)
        );
        } catch (err) {
            console.error(err);
            setError("Failed to remove item");
        }
    }, []);

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                cartCount,
                loading,
                error,
                addToCart,
                updateCartItemQuantity,
                removeFromCart,
                clearCart
            }}
        > {children} </CartContext.Provider>
    );
    
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used inside a CartProvider");
    return ctx;
};