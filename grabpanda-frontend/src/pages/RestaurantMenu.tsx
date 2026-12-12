
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import api from "../api/axios";

interface Food {
    id: string;
    foodName: string;
    description?: string;
    price: number;
    imageUrl?: string;
    available?: boolean;
}

import { useCart } from "../context/CartContext";

export default function RestaurantMenu() {
    const { addToCart } = useCart();
    const { id } = useParams<{ id: string }>();
    const ORANGE = "#FF5200";
    const [foods, setFoods] = useState<Food[]>([]);
    const [restaurantName, setRestaurantName] = useState("Restaurant Menu");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) {
            setError("Restaurant ID is missing.");
            setLoading(false);
            return;
        }

        setLoading(true);
        setError("");

        Promise.all([
            api.get(`/customer/restaurants/${id}`),
            api.get<Food[]>(`/customer/restaurants/${id}/foods`),
        ])
            .then(([restaurantResponse, foodResponse]) => {
                const restaurant = restaurantResponse.data;

                setRestaurantName(
                    restaurant.restaurantName ?? restaurant.name ?? "Restaurant Menu"
                );
                setFoods(foodResponse.data);
            })
            .catch(() => {
                setError(
                    "Unable to load this restaurant's menu. Please try again."
                );
            })
            .finally(() => setLoading(false));
    }, [id]);

    return (
        <main className="gp-menu-page">
            <div className="container py-5">
                <Link to="/" className="gp-back-link">
                    <FiArrowLeft /> Back to restaurants
                </Link>

                <div className="gp-menu-heading">
                    <p className="gp-eyebrow">MADE FRESH FOR YOU</p>
                    <h1>{restaurantName}</h1>
                    <p>Discover something delicious from our menu.</p>
                </div>

                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border gp-spinner" role="status">
                            <span className="visually-hidden">Loading menu...</span>
                        </div>
                        <p className="text-secondary mt-3">Loading delicious food...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="alert alert-warning">{error}</div>
                )}

                {!loading && !error && foods.length === 0 && (
                    <div className="gp-empty-state text-center py-5">
                        <div className="gp-empty-emoji">🍜</div>
                        <h4>No menu items yet</h4>
                        <p className="text-secondary">
                            This restaurant hasn't added food items yet.
                        </p>
                    </div>
                )}

                {!loading && !error && foods.length > 0 && (
                    <div className="row g-4">
                        {foods.map((food) => (
                            <div className="col-sm-6 col-lg-4" key={food.id}>
                                <article className="card gp-food-card h-100">
                                    <img
                                        className="gp-food-image"
                                        src={
                                            food.imageUrl ||
                                            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800"
                                        }
                                        alt={food.foodName}
                                        loading="lazy"
                                    />

                                    <div className="card-body d-flex flex-column p-4">
                                        <h5 className="gp-card-title">{food.foodName}</h5>

                                        <p className="gp-card-description">
                                            {food.description || "Prepared fresh with care."}
                                        </p>

                                        <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
                                            <strong className="gp-food-price">
                                                {Number(food.price).toLocaleString()} MMK
                                            </strong>

                                            <button
                                                type="button"
                                                className="btn gp-add-button"
                                                disabled={food.available === false}
                                                onClick={() => {
                                                    // Cart integration is the next step.
                                                    alert(`${food.foodName} — cart integration is next!`);
                                                }}
                                            >
                                                {food.available === false ? (
                                                    "Unavailable"
                                                ) : (
                                                    <>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm text-white fw-bold px-3 py-2"
                                                            style={{ background: ORANGE, borderRadius: 8, border: "none" }}
                                                            onClick={() => addToCart(food)}
                                                        >
                                                            Add to Cart
                                                        </button>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        ))}
                    </div>
                )}

                <div className="gp-menu-cart-link">
                    <Link to="/cart" className="btn gp-button">
                        <FiShoppingBag /> View cart
                    </Link>
                </div>
            </div>
        </main>
    );
}
