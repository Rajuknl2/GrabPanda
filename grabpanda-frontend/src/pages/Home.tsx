import { useEffect, useState } from "react";
import {
    FiArrowRight,
    FiSearch,
    FiStar,
    FiClock,
    FiMapPin,
    FiZap,
    FiShield,
    FiAward,
} from "react-icons/fi";

import api from "../api/axios";
import type { Restaurant } from "../types/restaurant";
import type { Food } from "../types/food";
import { useCart } from "../context/CartContext";

const ORANGE = "#FF5200";
const LIGHT_BG = "#FFF7ED";
const TEXT_MAIN = "#1F2937";
const TEXT_MUTED = "#6B7280";

export default function Home() {
    const { addToCart } = useCart();
    const [search] = useState("");
    const [deliveryAddress, setDeliveryAddress] = useState("");

    // Restaurant States
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Food States
    const [foods, setFoods] = useState<Food[]>([]);
    const [loadingFoods, setLoadingFoods] = useState(true);
    const [foodError, setFoodError] = useState("");

    // Fetch Data
    useEffect(() => {
        let active = true;

        api.get<Restaurant[]>("/customer/restaurants")
            .then((response) => {
                if (active) {
                    setRestaurants(response.data || []);
                    setError("");
                }
            })
            .catch(() => {
                if (active) {
                    setError("Unable to load restaurants. Please check your connection.");
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        api.get<Food[]>("/customer/foods")
            .then((response) => {
                if (active) {
                    setFoods(response.data || []);
                    setFoodError("");
                }
            })
            .catch(() => {
                if (active) {
                    setFoodError("Unable to load food items right now.");
                }
            })
            .finally(() => {
                if (active) setLoadingFoods(false);
            });

        return () => {
            active = false;
        };
    }, []);

    // Filter Logic
    const filteredRestaurants = restaurants.filter((restaurant) => {
        const item = restaurant as Restaurant & Record<string, unknown>;
        const searchableText = [
            item.restaurantName,
            item.categoryName,
            item.cuisine,
            item.description,
        ]
            .filter((value): value is string => typeof value === "string")
            .join(" ")
            .toLowerCase();

        return searchableText.includes(search.trim().toLowerCase());
    });

    const getCategoryName = (food: Food): string => {
        return (
            food.categoryName ||
            food.category?.categoryName ||
            food.category?.name ||
            "Fast Food"
        );
    };

    const filteredFoods = foods.filter((food) => {
        const foodName = food.foodName || "";
        const desc = food.description || "";
        const catName = getCategoryName(food);
        const searchableText = `${foodName} ${desc} ${catName}`.toLowerCase();

        return searchableText.includes(search.trim().toLowerCase());
    });

    return (
        <main style={{ background: "#FAFAFA", color: TEXT_MAIN, fontFamily: "'Inter', sans-serif" }}>
            {/* HERO SECTION */}
            <section
                id="home"
                className="position-relative overflow-hidden py-4 py-lg-5"
                style={{
                    background: "linear-gradient(180deg, #FFF5ED 0%, #FFFFFF 100%)",
                }}
            >
                <div className="container px-3 px-lg-4">
                    <div className="row align-items-center g-4">
                        {/* Hero Text Content */}
                        <div className="col-lg-6">
                            {/* Subtitle Badge */}
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <span
                                    className="fw-bold text-uppercase"
                                    style={{
                                        color: ORANGE,
                                        fontSize: "0.85rem",
                                        letterSpacing: "0.5px",
                                    }}
                                >
                                    Good Food, Great Mood
                                </span>
                                <div style={{ height: 2, width: 32, background: ORANGE }} />
                            </div>

                            {/* Main Title */}
                            <h1
                                className="fw-black mb-3"
                                style={{
                                    fontSize: "clamp(2.5rem, 5vw, 4rem)",
                                    lineHeight: 1.1,
                                    fontWeight: 800,
                                    color: "#111827",
                                }}
                            >
                                Your Favorite Food,
                                <br />
                                <span style={{ color: ORANGE }}>Delivered Fast</span>
                            </h1>

                            <p
                                className="mb-4"
                                style={{
                                    color: TEXT_MUTED,
                                    fontSize: "1.05rem",
                                    lineHeight: 1.6,
                                    maxWidth: 480,
                                }}
                            >
                                Order from the best restaurants in your city. Fresh food, fast delivery, right to your door.
                            </p>

                            {/* Address Search Bar */}
                            <form
                                className="d-flex align-items-center bg-white p-2 mb-4 shadow-sm"
                                style={{
                                    borderRadius: 14,
                                    border: "1px solid #E5E7EB",
                                    maxWidth: 520,
                                }}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth" });
                                }}
                            >
                                <FiMapPin size={20} className="ms-3 text-muted flex-shrink-0" />
                                <input
                                    className="form-control border-0 shadow-none px-3"
                                    type="text"
                                    placeholder="Enter your delivery address"
                                    value={deliveryAddress}
                                    onChange={(e) => setDeliveryAddress(e.target.value)}
                                    style={{ fontSize: "0.95rem" }}
                                />
                                <button
                                    type="submit"
                                    className="btn text-white fw-bold d-flex align-items-center gap-2 px-4 py-2 flex-shrink-0"
                                    style={{
                                        background: ORANGE,
                                        borderRadius: 10,
                                        border: "none",
                                        fontSize: "0.95rem",
                                    }}
                                >
                                    <FiSearch size={18} /> Find Food
                                </button>
                            </form>

                            {/* Features Row */}
                            <div className="d-flex flex-wrap gap-4 pt-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: ORANGE }}
                                    >
                                        <FiZap size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark style-sm" style={{ fontSize: "0.85rem" }}>Fast Delivery</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Get your food quickly</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: ORANGE }}
                                    >
                                        <FiShield size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark style-sm" style={{ fontSize: "0.85rem" }}>Secure Payment</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>100% safe & secure</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: ORANGE }}
                                    >
                                        <FiAward size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark style-sm" style={{ fontSize: "0.85rem" }}>Top Restaurants</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Best quality food</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Panda Mascot Illustration */}
                        <div className="col-lg-6 position-relative text-center">
                            <div className="position-relative d-inline-block">
                                <img
                                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&auto=format&fit=crop&q=80"
                                    alt="GrabPanda Mascot and Food"
                                    className="img-fluid rounded-4 shadow-lg"
                                    style={{ maxHeight: 420, objectFit: "cover", borderRadius: 24 }}
                                />
                                <div
                                    className="position-absolute bottom-0 end-0 bg-white p-3 shadow-sm rounded-3 d-none d-md-block text-start"
                                    style={{ transform: "translate(10%, 10%)", border: "1px solid #F3F4F6" }}
                                >
                                    <div className="fw-bold text-dark" style={{ fontSize: "0.9rem" }}>Fresh Food</div>
                                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>Happy People ♡</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* RESTAURANTS SECTION */}
            <section id="restaurants" className="container px-3 px-lg-4 py-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold text-dark mb-1" style={{ fontSize: "1.75rem" }}>
                            Top Restaurants
                        </h2>
                        <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
                            Discover the best restaurants near you
                        </p>
                    </div>
                    <a
                        href="#all-restaurants"
                        className="fw-bold text-decoration-none d-flex align-items-center gap-1"
                        style={{ color: ORANGE, fontSize: "0.9rem" }}
                    >
                        View All <FiArrowRight />
                    </a>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" style={{ color: ORANGE }} role="status" />
                    </div>
                ) : error ? (
                    <div className="alert alert-warning text-center">{error}</div>
                ) : (
                    <div className="row g-4">
                        {filteredRestaurants.map((restaurant) => (
                            <div key={restaurant.id} className="col-12 col-sm-6 col-lg-3">
                                <div
                                    className="card h-100 border-0 shadow-sm bg-white"
                                    style={{ borderRadius: 16, overflow: "hidden" }}
                                >
                                    <div className="position-relative">
                                        <img
                                            src={restaurant.imageUrl || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=80"}
                                            alt={restaurant.restaurantName}
                                            className="card-img-top object-fit-cover"
                                            style={{ height: 160 }}
                                        />
                                        <span
                                            className="position-absolute top-0 end-0 m-2 badge bg-white text-dark shadow-sm d-flex align-items-center gap-1 px-2 py-1"
                                            style={{ borderRadius: 8, fontSize: "0.75rem", fontWeight: 700 }}
                                        >
                                            <FiStar fill="#FFB800" color="#FFB800" size={12} /> 4.7
                                        </span>
                                    </div>
                                    <div className="card-body p-3">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: "1rem" }}>
                                            {restaurant.restaurantName}
                                        </h5>
                                        <div className="d-flex flex-wrap gap-1 mb-3">
    <span
        className="badge bg-light text-secondary fw-normal"
        style={{ fontSize: "0.7rem", padding: "4px 8px" }}
    >
        Fast Delivery
    </span>
                                            <span
                                                className="badge bg-light text-secondary fw-normal"
                                                style={{ fontSize: "0.7rem", padding: "4px 8px" }}
                                            >
        Restaurant
    </span>
                                        </div>
                                        <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: "0.8rem" }}>
                                            <FiClock color={ORANGE} size={14} />
                                            <span>25 - 35 min</span>
                                        </div>
                                        <button
                                            type="button"
                                            className="btn gp-card-link d-flex align-items-center gap-1 p-0 shadow-none border-0 bg-transparent fw-bold"
                                            style={{ color: ORANGE, fontSize: "0.85rem" }}
                                            onClick={() => {
                                                window.location.href = `/restaurants/${restaurant.id}`;
                                            }}
                                        >
                                            Explore menu <FiArrowRight size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* POPULAR FOODS SECTION */}
            <section id="foods" className="container px-3 px-lg-4 pb-5">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold text-dark mb-1" style={{ fontSize: "1.75rem" }}>
                            Popular Foods
                        </h2>
                        <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>
                            Most loved dishes by our customers
                        </p>
                    </div>
                    <a
                        href="#all-foods"
                        className="fw-bold text-decoration-none d-flex align-items-center gap-1"
                        style={{ color: ORANGE, fontSize: "0.9rem" }}
                    >
                        View All <FiArrowRight />
                    </a>
                </div>

                {loadingFoods ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" style={{ color: ORANGE }} role="status" />
                    </div>
                ) : foodError ? (
                    <div className="alert alert-warning text-center">{foodError}</div>
                ) : (
                    <div className="row g-4">
                        {filteredFoods.map((food) => (
                            <div key={food.id} className="col-12 col-sm-6 col-lg-3">
                                <div
                                    className="card h-100 border-0 shadow-sm bg-white"
                                    style={{ borderRadius: 16, overflow: "hidden" }}
                                >
                                    <div className="position-relative">
                                        <img
                                            src={food.imageUrl || food.foodImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop&q=80"}
                                            alt={food.foodName}
                                            className="card-img-top object-fit-cover"
                                            style={{ height: 160 }}
                                        />
                                        <span
                                            className="position-absolute top-0 end-0 m-2 badge bg-white text-dark shadow-sm d-flex align-items-center gap-1 px-2 py-1"
                                            style={{ borderRadius: 8, fontSize: "0.75rem", fontWeight: 700 }}
                                        >
                                            <FiStar fill="#FFB800" color="#FFB800" size={12} /> 4.5
                                        </span>
                                    </div>
                                    <div className="card-body p-3 d-flex flex-column">
                                        <h5 className="fw-bold text-dark mb-1" style={{ fontSize: "1rem" }}>
                                            {food.foodName}
                                        </h5>
                                        <p className="text-muted small mb-3 flex-grow-1" style={{ fontSize: "0.8rem", lineHeight: 1.4 }}>
                                            {food.description || "Tasty & fresh delivery right to your location."}
                                        </p>
                                        <div className="d-flex align-items-center justify-content-between mt-auto">
                                            <span className="fw-bold text-dark" style={{ fontSize: "1.05rem" }}>
                                                ${food.price.toFixed(2)}
                                            </span>
                                            <button
                                                type="button"
                                                className="btn btn-sm text-white fw-bold px-3 py-2"
                                                style={{ background: ORANGE, borderRadius: 8, border: "none" }}
                                                onClick={() => addToCart(food)}
                                            >
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}