import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Food } from "../types/food";

export interface CartItem {
    food: Food;
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (food: Food) => void;
    removeFromCart: (foodId: string | number) => void;
    clearCart: () => void;
    totalItems: number;
    totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>(() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (food: Food) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.food.id === food.id);
            if (existing) {
                return prev.map((item) =>
                    item.food.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { food, quantity: 1 }];
        });
    };

    const removeFromCart = (foodId: string | number) => {
        setCart((prev) => prev.filter((item) => item.food.id !== foodId));
    };

    const clearCart = () => setCart([]);

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.food.price * item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                clearCart,
                totalItems,
                totalAmount
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
}