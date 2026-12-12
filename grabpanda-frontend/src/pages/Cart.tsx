
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiArrowLeft,
    FiCheckCircle,
    FiClock,
    FiCreditCard,
    FiMapPin,
    FiShoppingBag,
    FiShoppingCart,
    FiShield,
    FiTrash2,
    FiTruck,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";
import api from "../api/axios";

const GREEN = "#315C43";
const DARK = "#17231C";
const MUTED = "#748078";
const LIGHT_GREEN = "#EAF3EC";

export default function Cart() {
    const navigate = useNavigate();

    const { cart, removeFromCart, clearCart, totalAmount } = useCart();

    const [deliveryAddress, setDeliveryAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("CASH_ON_DELIVERY");
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const formatPrice = (price: number) =>
        `${Number(price).toLocaleString("en-US")} MMK`;

    const handleCheckout = async () => {
        if (cart.length === 0) return;

        if (!deliveryAddress.trim()) {
            setErrorMessage("Please enter your delivery address.");
            return;
        }

        try {
            setIsCheckingOut(true);
            setErrorMessage("");

            await api.post("/customer/orders", {
                items: cart.map((item) => ({
                    foodId: item.food.id,
                    quantity: item.quantity,
                })),
                paymentMethod,
                deliveryAddress: deliveryAddress.trim(),
            });

            // Show confirmation before displaying the empty-cart state.
            clearCart();
            setOrderSuccess(true);
        } catch (err: unknown) {
            const error = err as {
                response?: {
                    data?: {
                        message?: string;
                    };
                };
            };

            setErrorMessage(
                error.response?.data?.message ||
                "We couldn't place your order. Please check your details and try again."
            );
        } finally {
            setIsCheckingOut(false);
        }
    };

    // SUCCESS SCREEN
    if (orderSuccess) {
        return (
            <main
                className="container py-5 px-3"
                style={{ minHeight: "75vh", color: DARK }}
            >
                <div
                    className="mx-auto text-center p-4 p-md-5 bg-white"
                    style={{
                        maxWidth: 650,
                        borderRadius: 28,
                        border: "1px solid #E6EBE7",
                        boxShadow: "0 16px 55px rgba(23,35,28,0.07)",
                    }}
                >
                    <div
                        className="d-inline-flex align-items-center justify-content-center mb-4"
                        style={{
                            width: 100,
                            height: 100,
                            borderRadius: "50%",
                            background: LIGHT_GREEN,
                            color: GREEN,
                        }}
                    >
                        <FiCheckCircle size={54} />
                    </div>

                    <div
                        className="small fw-bold text-uppercase mb-2"
                        style={{ color: GREEN, letterSpacing: 2 }}
                    >
                        ORDER CONFIRMED
                    </div>

                    <h1
                        className="fw-bold mb-3"
                        style={{
                            fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                            letterSpacing: "-1px",
                        }}
                    >
                        Your food is on its way!
                    </h1>

                    <p
                        className="mx-auto mb-4"
                        style={{
                            color: MUTED,
                            lineHeight: 1.8,
                            maxWidth: 430,
                        }}
                    >
                        Thank you for ordering with GRABPANDA. Your order
                        has been submitted successfully.
                    </p>

                    <div
                        className="text-start p-3 p-md-4 mb-4"
                        style={{
                            background: "#F8FAF8",
                            borderRadius: 18,
                            border: "1px solid #E9EEEA",
                        }}
                    >
                        <div className="d-flex align-items-center gap-3 mb-3">
                            <div
                                className="d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{
                                    width: 44,
                                    height: 44,
                                    background: LIGHT_GREEN,
                                    borderRadius: 13,
                                    color: GREEN,
                                }}
                            >
                                <FiTruck size={22} />
                            </div>
                            <div>
                                <div className="fw-bold">
                                    Order placed successfully
                                </div>
                                <small style={{ color: MUTED }}>
                                    Your order has been sent to the restaurant.
                                </small>
                            </div>
                        </div>

                        <div className="d-flex align-items-center gap-3">
                            <div
                                className="d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{
                                    width: 44,
                                    height: 44,
                                    background: LIGHT_GREEN,
                                    borderRadius: 13,
                                    color: GREEN,
                                }}
                            >
                                <FiCreditCard size={21} />
                            </div>
                            <div>
                                <div className="fw-bold">Payment method</div>
                                <small style={{ color: MUTED }}>
                                    {paymentMethod === "CASH_ON_DELIVERY"
                                        ? "Cash on Delivery"
                                        : paymentMethod === "KBZ_PAY"
                                            ? "KBZ Pay / Mobile Wallet"
                                            : "Credit / Debit Card"}
                                </small>
                            </div>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="btn w-100 fw-bold py-3 text-white mb-3"
                        style={{
                            background: GREEN,
                            borderRadius: 14,
                            border: "none",
                        }}
                        onClick={() => navigate("/")}
                    >
                        <FiShoppingBag className="me-2" />
                        Continue Shopping
                    </button>

                    <button
                        type="button"
                        className="btn w-100 fw-semibold py-2"
                        style={{
                            color: GREEN,
                            borderRadius: 14,
                        }}
                        onClick={() => navigate("/")}
                    >
                        Back to Home
                    </button>
                </div>
            </main>
        );
    }

    // EMPTY CART
    if (cart.length === 0) {
        return (
            <main
                className="container py-5 px-3"
                style={{ minHeight: "70vh", color: DARK }}
            >
                <div
                    className="mx-auto text-center p-4 p-md-5"
                    style={{
                        maxWidth: 600,
                        borderRadius: 26,
                        background: "#FFFFFF",
                        border: "1px solid #E8ECE9",
                    }}
                >
                    <div
                        className="d-inline-flex align-items-center justify-content-center mb-4"
                        style={{
                            width: 95,
                            height: 95,
                            borderRadius: "50%",
                            background: LIGHT_GREEN,
                            color: GREEN,
                        }}
                    >
                        <FiShoppingCart size={42} />
                    </div>

                    <h2 className="fw-bold mb-3">Your cart is empty</h2>

                    <p
                        className="mb-4"
                        style={{ color: MUTED, lineHeight: 1.8 }}
                    >
                        Your next favourite meal is waiting for you.
                        Explore our menu and add something delicious!
                    </p>

                    <button
                        type="button"
                        className="btn text-white fw-bold px-4 py-3"
                        style={{
                            background: GREEN,
                            borderRadius: 13,
                        }}
                        onClick={() => navigate("/")}
                    >
                        Explore Food <FiArrowLeft className="ms-2" />
                    </button>
                </div>
            </main>
        );
    }

    // CART AND CHECKOUT
    return (
        <main
            style={{
                background: "#F7F9F7",
                minHeight: "80vh",
                color: DARK,
            }}
        >
            <div className="container py-4 py-lg-5 px-3 px-lg-4">
                {/* Page heading */}
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 mb-lg-5">
                    <div>
                        <div
                            className="small fw-bold text-uppercase mb-2"
                            style={{
                                color: GREEN,
                                letterSpacing: 2,
                            }}
                        >
                            YOUR ORDER
                        </div>

                        <h1
                            className="fw-bold mb-2"
                            style={{
                                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                                letterSpacing: "-1px",
                            }}
                        >
                            My Shopping Cart
                        </h1>

                        <p className="mb-0" style={{ color: MUTED }}>
                            Review your food and complete your order.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="btn bg-white fw-semibold"
                        style={{
                            border: "1px solid #E0E7E1",
                            borderRadius: 12,
                            padding: "11px 16px",
                            color: GREEN,
                        }}
                        onClick={() => navigate("/")}
                    >
                        <FiArrowLeft className="me-2" />
                        Continue Shopping
                    </button>
                </div>

                <div className="row g-4 g-xl-5">
                    {/* Cart items */}
                    <div className="col-lg-7 col-xl-8">
                        <div
                            className="bg-white overflow-hidden"
                            style={{
                                border: "1px solid #E6EBE7",
                                borderRadius: 22,
                            }}
                        >
                            <div
                                className="d-flex justify-content-between align-items-center p-3 p-md-4"
                                style={{
                                    borderBottom: "1px solid #E9EEEA",
                                }}
                            >
                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Your Items
                                    </h5>
                                    <small style={{ color: MUTED }}>
                                        {cart.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )}{" "}
                                        items in your cart
                                    </small>
                                </div>

                                <span
                                    className="d-inline-flex align-items-center justify-content-center rounded-pill px-3 py-2 fw-bold"
                                    style={{
                                        background: LIGHT_GREEN,
                                        color: GREEN,
                                    }}
                                >
                                    {cart.length}{" "}
                                    {cart.length === 1 ? "item" : "items"}
                                </span>
                            </div>

                            <div className="p-3 p-md-4">
                                {cart.map((item) => (
                                    <div
                                        key={item.food.id}
                                        className="d-flex gap-3 align-items-center py-3"
                                        style={{
                                            borderBottom:
                                                "1px solid #EDF0ED",
                                        }}
                                    >
                                        <img
                                            src={
                                                item.food.imageUrl ||
                                                item.food.foodImage ||
                                                "https://placehold.co/120x120?text=Food"
                                            }
                                            alt={item.food.foodName}
                                            onError={(event) => {
                                                event.currentTarget.onerror =
                                                    null;
                                                event.currentTarget.src =
                                                    "https://placehold.co/120x120?text=Food";
                                            }}
                                            style={{
                                                width: 90,
                                                height: 90,
                                                objectFit: "cover",
                                                borderRadius: 16,
                                                background: "#F0F3F0",
                                                flexShrink: 0,
                                            }}
                                        />

                                        <div className="flex-grow-1 min-w-0">
                                            <h6 className="fw-bold mb-2">
                                                {item.food.foodName}
                                            </h6>

                                            <div
                                                className="small mb-2"
                                                style={{ color: MUTED }}
                                            >
                                                {formatPrice(item.food.price)}{" "}
                                                each
                                            </div>

                                            <div className="d-flex align-items-center gap-2">
                                                <span
                                                    className="rounded-pill px-3 py-1 small fw-semibold"
                                                    style={{
                                                        background: "#F1F4F1",
                                                        color: DARK,
                                                    }}
                                                >
                                                    Qty: {item.quantity}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-end flex-shrink-0">
                                            <div className="fw-bold mb-3">
                                                {formatPrice(
                                                    item.food.price *
                                                    item.quantity
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                className="btn btn-sm"
                                                aria-label={`Remove ${item.food.foodName}`}
                                                title="Remove item"
                                                style={{
                                                    color: "#B54747",
                                                    background: "#FFF0F0",
                                                    borderRadius: 10,
                                                }}
                                                onClick={() =>
                                                    removeFromCart(item.food.id)
                                                }
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <div className="d-flex justify-content-between align-items-center pt-4">
                                    <span
                                        className="small"
                                        style={{ color: MUTED }}
                                    >
                                        Item subtotal
                                    </span>

                                    <span className="fw-bold">
                                        {formatPrice(totalAmount)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Delivery information */}
                        <div
                            className="bg-white p-3 p-md-4 mt-4"
                            style={{
                                border: "1px solid #E6EBE7",
                                borderRadius: 22,
                            }}
                        >
                            <div className="d-flex align-items-center gap-3 mb-3">
                                <div
                                    className="d-flex align-items-center justify-content-center"
                                    style={{
                                        width: 46,
                                        height: 46,
                                        borderRadius: 14,
                                        background: LIGHT_GREEN,
                                        color: GREEN,
                                    }}
                                >
                                    <FiMapPin size={22} />
                                </div>

                                <div>
                                    <h5 className="fw-bold mb-1">
                                        Delivery Address
                                    </h5>
                                    <small style={{ color: MUTED }}>
                                        Where should we deliver your food?
                                    </small>
                                </div>
                            </div>

                            <textarea
                                id="delivery-address"
                                className="form-control"
                                rows={3}
                                placeholder="Enter your street, township, city and any delivery instructions..."
                                value={deliveryAddress}
                                onChange={(event) => {
                                    setDeliveryAddress(event.target.value);
                                    if (errorMessage) setErrorMessage("");
                                }}
                                style={{
                                    borderRadius: 13,
                                    borderColor: "#DDE5DE",
                                    padding: 14,
                                    resize: "vertical",
                                }}
                            />
                        </div>
                    </div>

                    {/* Order summary */}
                    <div className="col-lg-5 col-xl-4">
                        <div
                            className="bg-white p-3 p-md-4"
                            style={{
                                border: "1px solid #E6EBE7",
                                borderRadius: 22,
                                position: "sticky",
                                top: 20,
                            }}
                        >
                            <h4 className="fw-bold mb-1">Order Summary</h4>

                            <p
                                className="small mb-4"
                                style={{ color: MUTED }}
                            >
                                Check your total before placing your order.
                            </p>

                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <span style={{ color: MUTED }}>
                                    Subtotal
                                </span>
                                <span className="fw-semibold">
                                    {formatPrice(totalAmount)}
                                </span>
                            </div>

                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <span style={{ color: MUTED }}>
                                    Delivery fee
                                </span>
                                <span
                                    className="small fw-semibold"
                                    style={{ color: MUTED }}
                                >
                                    Calculated by restaurant
                                </span>
                            </div>

                            <hr style={{ borderColor: "#E6EBE7" }} />

                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <span className="fw-bold">Item subtotal</span>
                                <span
                                    className="fw-bold"
                                    style={{
                                        fontSize: "1.35rem",
                                        color: GREEN,
                                    }}
                                >
                                    {formatPrice(totalAmount)}
                                </span>
                            </div>

                            <label
                                htmlFor="payment-method"
                                className="form-label fw-bold small"
                            >
                                PAYMENT METHOD
                            </label>

                            <select
                                id="payment-method"
                                className="form-select mb-4"
                                value={paymentMethod}
                                onChange={(event) =>
                                    setPaymentMethod(event.target.value)
                                }
                                style={{
                                    borderRadius: 12,
                                    padding: 13,
                                    borderColor: "#DDE5DE",
                                }}
                            >
                                <option value="CASH_ON_DELIVERY">
                                    Cash on Delivery
                                </option>
                                <option value="CREDIT_CARD">
                                    Credit / Debit Card
                                </option>
                                <option value="KBZ_PAY">
                                    KBZ Pay / Mobile Wallet
                                </option>
                            </select>

                            {errorMessage && (
                                <div
                                    className="alert alert-danger small"
                                    role="alert"
                                    style={{ borderRadius: 12 }}
                                >
                                    {errorMessage}
                                </div>
                            )}

                            <button
                                type="button"
                                className="btn w-100 fw-bold text-white py-3"
                                style={{
                                    background: GREEN,
                                    borderRadius: 14,
                                    border: "none",
                                    opacity: isCheckingOut ? 0.75 : 1,
                                }}
                                onClick={handleCheckout}
                                disabled={isCheckingOut || cart.length === 0}
                            >
                                {isCheckingOut ? (
                                    <>
                                        <span
                                            className="spinner-border spinner-border-sm me-2"
                                            role="status"
                                        />
                                        Placing Your Order...
                                    </>
                                ) : (
                                    <>
                                        Place Order Now
                                        <FiShoppingBag className="ms-2" />
                                    </>
                                )}
                            </button>

                            <div
                                className="d-flex align-items-start gap-2 mt-3 p-3"
                                style={{
                                    background: "#F5F8F5",
                                    borderRadius: 12,
                                }}
                            >
                                <FiShield
                                    size={19}
                                    style={{
                                        color: GREEN,
                                        flexShrink: 0,
                                    }}
                                />
                                <small
                                    style={{
                                        color: MUTED,
                                        lineHeight: 1.6,
                                    }}
                                >
                                    Your order is submitted securely through
                                    GRABPANDA.
                                </small>
                            </div>

                            <div
                                className="d-flex align-items-center justify-content-center gap-2 mt-3 small"
                                style={{ color: MUTED }}
                            >
                                <FiClock size={15} />
                                <span>Fresh food, delivered to your door</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
