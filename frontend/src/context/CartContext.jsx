    import { createContext, useState, useEffect } from "react";

    export const CartContext = createContext();

    export const CartProvider = ({ children }) => {
    // Inicializa desde localStorage si existe
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [total, setTotal] = useState(0);

    // Calcula total cada vez que cambie el carrito
    useEffect(() => {
        const newTotal = cart.reduce(
        (acc, item) => acc + Number(item.precio) * item.cantidad,
        0
        );
        setTotal(newTotal);
        // Guarda en localStorage
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    // Agrega producto al carrito o actualiza cantidad
    const addToCart = (product, quantity = 1) => {
        setCart((prev) => {
        const existing = prev.find((p) => p.id === product.id);
        if (existing) {
            const updated = prev.map((p) =>
            p.id === product.id
                ? { ...p, cantidad: Math.max(1, p.cantidad + quantity) }
                : p
            );
            return updated;
        }
        return [...prev, { ...product, cantidad: quantity }];
        });
    };

    // Elimina un producto del carrito
    const removeFromCart = (id) => {
        setCart((prev) => prev.filter((p) => p.id !== id));
    };

    // Vaciar todo el carrito
    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider
        value={{ cart, total, addToCart, removeFromCart, clearCart }}
        >
        {children}
        </CartContext.Provider>
    );
    };
