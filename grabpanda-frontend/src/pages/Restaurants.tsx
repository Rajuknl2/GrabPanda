import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiSliders, FiRefreshCw, FiZap, FiShield, FiAward } from "react-icons/fi";

import api from "../api/axios";
import RestaurantCard from "../components/RestaurantCard";
import type { Restaurant } from "../types/restaurant";

type SortOption = "recommended" | "name" | "rating";

const PRIMARY = "#315C43"; // Main brand accent color
const TEXT_MUTED = "#6B7280";
const LIGHT_BG = "#F4F6F4";

export default function Restaurants() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [search, setSearch] = useState("");
    const [minRating, setMinRating] = useState("0");
    const [sortBy, setSortBy] = useState<SortOption>("recommended");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadRestaurants = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get<Restaurant[]>(
                "/customer/restaurants"
            );
            setRestaurants(response.data);
        } catch {
            setError(
                "We couldn't load restaurants. Check your connection and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void loadRestaurants();
    }, []);

    const filteredRestaurants = useMemo(() => {
        const result = restaurants.filter((restaurant) => {
            const name = restaurant.restaurantName ?? "";
            const description = restaurant.description ?? "";
            const query = search.trim().toLowerCase();

            const matchesSearch =
                name.toLowerCase().includes(query) ||
                description.toLowerCase().includes(query);

            const rating = Number(restaurant.rating ?? 0);
            const matchesRating = rating >= Number(minRating);

            return matchesSearch && matchesRating;
        });

        if (sortBy === "name") {
            result.sort((a, b) =>
                (a.restaurantName ?? "").localeCompare(b.restaurantName ?? "")
            );
        }

        if (sortBy === "rating") {
            result.sort(
                (a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0)
            );
        }

        return result;
    }, [restaurants, search, minRating, sortBy]);

    const clearFilters = () => {
        setSearch("");
        setMinRating("0");
        setSortBy("recommended");
    };

    return (
        <main className="min-vh-100 bg-light pb-5">
            {/* HERO SECTION - Matching Home Design */}
            <section
                id="home"
                className="position-relative overflow-hidden py-4 py-lg-5"
                style={{
                    background: "linear-gradient(180deg, #FFF5ED 0%, #FFFFFF 100%)",
                }}
            >
                <div className="container px-3 px-lg-4">
                    <nav aria-label="breadcrumb" className="mb-3">
                        <ol className="breadcrumb mb-2 small" style={{ "--bs-breadcrumb-divider": "'>'" } as any}>
                            <li className="breadcrumb-item">
                                <Link to="/" className="text-decoration-none text-muted">Home</Link>
                            </li>
                            <li className="breadcrumb-item active text-dark fw-semibold" aria-current="page">Restaurants</li>
                        </ol>
                    </nav>

                    <div className="row align-items-center g-4">
                        {/* Hero Text Content */}
                        <div className="col-lg-6">
                            {/* Subtitle Badge */}
                            <div className="d-flex align-items-center gap-2 mb-3">
                                <span
                                    className="fw-bold text-uppercase"
                                    style={{
                                        color: PRIMARY,
                                        fontSize: "0.85rem",
                                        letterSpacing: "0.5px",
                                    }}
                                >
                                    Your Next Favourite Meal
                                </span>
                                <div style={{ height: 2, width: 32, background: PRIMARY }} />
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
                                Find Your Kind
                                <br />
                                <span style={{ color: PRIMARY }}>Of Delicious.</span>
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
                                Explore local restaurants, check ratings, and discover something worth craving right to your door.
                            </p>

                            {/* Search Bar Form */}
                            <form
                                className="d-flex align-items-center bg-white p-2 mb-4 shadow-sm"
                                style={{
                                    borderRadius: 14,
                                    border: "1px solid #E5E7EB",
                                    maxWidth: 520,
                                }}
                                onSubmit={(e) => {
                                    e.preventDefault();
                                }}
                            >
                                <FiSearch size={20} className="ms-3 text-muted flex-shrink-0" />
                                <input
                                    className="form-control border-0 shadow-none px-3"
                                    type="search"
                                    placeholder="Search restaurants or cuisines..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    style={{ fontSize: "0.95rem" }}
                                />
                                {search && (
                                    <button
                                        type="button"
                                        className="btn btn-sm text-secondary me-2 rounded-pill px-3"
                                        onClick={() => setSearch("")}
                                    >
                                        Clear
                                    </button>
                                )}
                            </form>

                            {/* Features Row */}
                            <div className="d-flex flex-wrap gap-4 pt-2">
                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiZap size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Fast Delivery</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Get your food quickly</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiShield size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Secure Ordering</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>100% safe checkout</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{ width: 36, height: 36, background: LIGHT_BG, color: PRIMARY }}
                                    >
                                        <FiAward size={18} />
                                    </div>
                                    <div>
                                        <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>Top Rated</div>
                                        <div className="text-muted" style={{ fontSize: "0.75rem" }}>Verified quality spots</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Illustration / Hero Image */}
                        <div className="col-lg-6 position-relative text-center">
                            <div className="position-relative d-inline-block">
                                <img
                                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"
                                    alt="Restaurant Interior and Dining"
                                    className="img-fluid rounded-4 shadow-lg"
                                    style={{ maxHeight: 420, objectFit: "cover", borderRadius: 24 }}
                                />
                                <div
                                    className="position-absolute bottom-0 end-0 bg-white p-3 shadow-sm rounded-3 d-none d-md-block text-start"
                                    style={{ transform: "translate(10%, 10%)", border: "1px solid #F3F4F6" }}
                                >
                                    <div className="fw-bold text-dark" style={{ fontSize: "0.9rem" }}>Top Restaurants</div>
                                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>Ready to order ⭐</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <div className="container px-3 px-lg-4 mt-5">
                {/* Filter Panel */}
                <div className="card border-0 shadow-sm rounded-4 p-4 mb-4 bg-white">
                    <div className="row g-3 align-items-center">
                        <div className="col-lg-5">
                            <div className="input-group border rounded-pill overflow-hidden bg-light">
                                <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                    <FiSearch size={18} />
                                </span>
                                <input
                                    type="search"
                                    className="form-control border-0 bg-transparent shadow-none py-2"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Filter current list by name or cuisine..."
                                    aria-label="Filter restaurants"
                                />
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3">
                            <div className="input-group border rounded-pill overflow-hidden bg-light px-2 py-1 align-items-center">
                                <span className="text-muted ps-2 pe-1">
                                    <FiSliders size={16} />
                                </span>
                                <select
                                    id="gp-rating-filter"
                                    className="form-select border-0 bg-transparent shadow-none py-1 small text-secondary"
                                    value={minRating}
                                    onChange={(event) => setMinRating(event.target.value)}
                                >
                                    <option value="0">All ratings</option>
                                    <option value="3">3.0+ stars</option>
                                    <option value="4">4.0+ stars</option>
                                    <option value="4.5">4.5+ stars</option>
                                </select>
                            </div>
                        </div>

                        <div className="col-sm-6 col-lg-3">
                            <div className="input-group border rounded-pill overflow-hidden bg-light px-2 py-1 align-items-center">
                                <select
                                    id="gp-sort-filter"
                                    className="form-select border-0 bg-transparent shadow-none py-1 small text-secondary"
                                    value={sortBy}
                                    onChange={(event) =>
                                        setSortBy(event.target.value as SortOption)
                                    }
                                >
                                    <option value="recommended">Recommended</option>
                                    <option value="rating">Highest rated</option>
                                    <option value="name">Name: A–Z</option>
                                </select>
                            </div>
                        </div>

                        <div className="col-lg-1">
                            <button
                                type="button"
                                className="btn btn-outline-secondary w-100 rounded-pill py-2 small fw-semibold"
                                onClick={clearFilters}
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <span className="text-uppercase small fw-bold" style={{ color: PRIMARY, letterSpacing: "1px" }}>
                            EXPLORE ALL SPOTS
                        </span>
                        <h3 className="fw-bold text-dark m-0">Restaurants near you</h3>
                    </div>
                    <span className="text-muted small">
                        {loading
                            ? "Finding restaurants..."
                            : `${filteredRestaurants.length} ${
                                filteredRestaurants.length === 1
                                    ? "restaurant"
                                    : "restaurants"
                            } found`}
                    </span>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="text-center py-5">
                        <div className="spinner-border" style={{ color: PRIMARY }} role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="text-muted mt-3">Finding your next favourite meal...</p>
                    </div>
                )}

                {/* Error State */}
                {!loading && error && (
                    <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-5">
                        <div className="fs-1 mb-2">📡</div>
                        <h4 className="fw-bold text-dark">Restaurants aren't loading</h4>
                        <p className="text-muted mb-4">{error}</p>
                        <button
                            type="button"
                            className="btn rounded-pill px-4 py-2 text-white fw-semibold d-inline-flex align-items-center gap-2"
                            style={{ background: PRIMARY }}
                            onClick={() => void loadRestaurants()}
                        >
                            <FiRefreshCw /> Try again
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && filteredRestaurants.length === 0 && (
                    <div className="text-center py-5 bg-white rounded-4 shadow-sm border p-5">
                        <div className="fs-1 mb-2">🍽️</div>
                        <h4 className="fw-bold text-dark">No restaurants found</h4>
                        <p className="text-muted mb-4">Try a different search or adjust your filters.</p>
                        <button
                            type="button"
                            className="btn rounded-pill px-4 py-2 text-white fw-semibold"
                            style={{ background: PRIMARY }}
                            onClick={clearFilters}
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* Results Grid */}
                {!loading && !error && filteredRestaurants.length > 0 && (
                    <div className="row g-4">
                        {filteredRestaurants.map((restaurant) => (
                            <div key={restaurant.id} className="col-md-6 col-lg-4">
                                <RestaurantCard restaurant={restaurant} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}