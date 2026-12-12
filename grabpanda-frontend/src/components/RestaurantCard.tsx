import { FiClock, FiHeart, FiStar, FiArrowRight } from "react-icons/fi";
import type { Restaurant } from "../types/restaurant";

interface RestaurantCardProps {
    restaurant: Restaurant;
}

export default function RestaurantCard({
                                           restaurant,
                                       }: RestaurantCardProps) {
    const imageUrl =
        restaurant.imageUrl ||
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800";

    return (
        <article className="card gp-restaurant-card h-100">
            <div className="gp-card-image-wrap">
                <img
                    src={imageUrl}
                    className="card-img-top gp-card-image"
                    alt={restaurant.restaurantName}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.src =
                            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800";
                    }}
                />

                <button
                    type="button"
                    className="gp-favorite-button"
                    aria-label={`Add ${restaurant.restaurantName} to favorites`}
                    onClick={() => {
                        alert("Favorites will be connected to your backend next.");
                    }}
                >
                    <FiHeart />
                </button>

                <span className="gp-card-badge">LOCAL FAVOURITE</span>
            </div>

            <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-start gap-2">
                    <h5 className="card-title gp-card-title">
                        {restaurant.restaurantName}
                    </h5>

                    <span className="gp-rating">
                        <FiStar />
                        {restaurant.rating ?? "New"}
                    </span>
                </div>

                <p className="card-text gp-card-description">
                    {restaurant.description || "Fresh food, made with care."}
                </p>

                {restaurant.address && (
                    <p className="gp-card-address">
                        {restaurant.address}
                    </p>
                )}

                <div className="gp-card-meta mt-auto">
                    <span>
                        <FiClock /> 25–35 min
                    </span>

                    <span>
                        {restaurant.deliveryFee != null
                            ? `${restaurant.deliveryFee.toLocaleString()} MMK delivery`
                            : "Delivery fee varies"}
                    </span>
                </div>

                <button
                    type="button"
                    className="btn gp-card-link"
                    onClick={() => {
                        window.location.href = `/restaurants/${restaurant.id}`;
                    }}
                >
                    Explore menu <FiArrowRight />
                </button>
            </div>
        </article>
    );
}