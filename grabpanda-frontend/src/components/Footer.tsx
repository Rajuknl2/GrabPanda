import { useState } from "react";
import { FiHeart, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Footer() {
    const [isJoinHovered, setIsJoinHovered] = useState(false);

    return (
        <footer
            className="mt-auto pt-5"
            style={{
                background: "#111827",
                color: "#F9FAFB",
            }}
        >
            <div className="container px-3 px-lg-4">

                {/* Main Footer */}
                <div className="row g-4 g-lg-5 pb-4">

                    {/* Brand */}
                    <div className="col-12 col-lg-5">
                        <Link
                            to="/"
                            className="navbar-brand d-inline-flex align-items-center gap-2 text-decoration-none mb-3"
                        >
                            <div
                                className="d-flex align-items-center justify-content-center"
                                style={{
                                    width: "38px",
                                    height: "38px",
                                    background: "#315C43",
                                    borderRadius: "11px",
                                    color: "#111827",
                                    fontSize: "23px",
                                    fontWeight: 800,
                                    flexShrink: 0,
                                }}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 128 128"><path fill="#4D4D4D" d="M63.99 16.83c-11.4-.29-20.55 4.65-20.55 4.65S31.82 4.11 15.42 16.41c-16.89 12.67-.99 30.83-.99 30.83S2.91 61.36 3.88 79.34c1.04 19.28 11.26 42.02 61.38 41.18s58.82-22.74 58.71-41.74c-.11-18.3-8.73-29-8.73-29s15.63-17.03 2.53-30.41s-28.02 4.65-28.02 4.65s-9.29-6.77-25.76-7.19"/><path fill="#FFF" d="M63.47 20.51c-9.45 0-21.02 1.95-36.64 17.15S3.74 70.75 8.39 88.21s18.72 29.42 56.73 29s50.64-11.66 54.76-30.97c1.54-7.22.98-19.73-5.35-31.53c-8.3-15.49-26.96-34.2-51.06-34.2"/><path fill="#4D4D4D" d="M53.53 49.87c-7.77-4.74-15.86.28-21.96 8.54c-5.32 7.2-10.72 9.56-11.17 17.08c-.38 6.29 4.32 15.3 14.08 15.3c8.92 0 10.89-8.45 15.02-14.17c4.12-5.73 15.65-19.66 4.03-26.75m18.96 1.69c-5.06 4.6-4.04 12.2-.28 16.99s6.09 7.46 7.7 10.42c2.11 3.89 9.61 18.31 21.68 8.82c12.29-9.67 3.03-21.47.19-24.4c-1.11-1.14-11.12-11.64-13.05-13.23c-2.49-2.07-9.02-5.17-16.24 1.4"/><path fill="#040301" d="M93.6 67.04c.32 4.99-1.41 9.29-5.82 9.67c-4.29.36-8.16-3.41-8.92-8.35c-.75-4.94 1.6-9.01 6.29-9.2c4.31-.17 8.08 2.06 8.45 7.88m-46.55 6.1c-2.36 3.51-7.43 4.3-11.17 1.5c-2.63-1.97-3.22-7.63-.84-11.73c2.51-4.33 7.62-4.94 11.43-2.24c3.02 2.15 3.87 7.59.58 12.47"/><path fill="#E0E0E0" d="M81.31 63.48c-1.07 2.6-.38 6.01 1.6 5.91c2.53-.12 1.69-2.25 2.53-3.28s2.35-3.19.75-4.41c-2.01-1.55-4.22.18-4.88 1.78m-44.11-.57c-1.77 2.8-1.39 5.24-.38 6.1c1.55 1.31 3.43-.52 4.65-2.77s2.77-4.18.89-5.58c-1.33-.99-4.04.47-5.16 2.25"/><path fill="#030200" d="M63.67 81.4c-5.63.07-12.29 3.85-12.39 5.73c-.09 1.88 2.82 4.04 4.79 5.54c1.47 1.12 4.69 2.91 4.41 3.85s-2.45 1.99-4.79 2.25c-3.1.35-7.17-2.39-8.17-3.1c-1.2-.84-3.94.35-2.67 2.82c1.26 2.45 3.71 4.06 6.34 4.72c2.84.71 4.41.54 4.41.54s2.74 3.9 7.88 4.32c5.82.47 8.63-4.69 8.63-4.69s3.53.55 5.82-.28c3.1-1.13 4.29-3.12 5.07-4.69c.9-1.83-.33-4.42-3.28-2.53c-2.35 1.5-3.47 3.19-8.12 2.98c-2.88-.13-4.08-1.95-4.08-2.7s3.47-2.82 5.54-4.32c2.08-1.52 3.66-3.19 3.75-4.6c.09-1.43-5.73-5.93-13.14-5.84"/><path fill="#FDA4A5" d="M63.99 99.4s-1.36 1.71-1.92 2.09s-2.44 1.43-2.44 1.43s1.44 1.61 3.31 1.83c3.59.42 5.07-1.62 5.07-1.62s-.82-.66-1.76-1.34c-.86-.62-2.26-2.39-2.26-2.39"/></svg>
                            </div>

                            <span
                                style={{
                                    fontSize: "1.4rem",
                                    fontWeight: 800,
                                    letterSpacing: "-1px",
                                    color: "#FFFFFF",
                                    lineHeight: 1,
                                }}
                            >
                                GRAB<span style={{ color: "#315C43" }}>PANDA</span>
                            </span>
                        </Link>

                        <p
                            className="small mb-3"
                            style={{
                                color: "#9CA3AF",
                                maxWidth: "360px",
                                lineHeight: 1.9,
                            }}
                        >
                            Your favorite meals, delivered to your door.
                            Discover local restaurants and enjoy every bite
                            with GRABPANDA.
                        </p>

                        <div
                            className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2"
                            style={{
                                background: "#1F2937",
                                color: "#D1D5DB",
                                fontSize: "0.8rem",
                            }}
                        >
                            <span
                                style={{
                                    width: "8px",
                                    height: "8px",
                                    background: "#315C43",
                                    borderRadius: "50%",
                                }}
                            />
                            Made for food lovers
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-6 col-lg-3">
                        <h6 className="fw-bold mb-3 text-white">
                            Explore
                        </h6>

                        <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                            <li>
                                <Link
                                    to="/"
                                    className="gp-footer-link"
                                >
                                    Home
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="/#categories"
                                    className="gp-footer-link"
                                >
                                    Categories
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/#restaurants"
                                    className="gp-footer-link"
                                >
                                    Restaurants
                                </a>
                            </li>
                            <li>
                                <Link
                                    to="/cart"
                                    className="gp-footer-link"
                                >
                                    My Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-12 col-lg-4">
                        <h6 className="fw-bold mb-3 text-white">
                            Get the Good Stuff
                        </h6>

                        <p
                            className="small mb-3"
                            style={{
                                color: "#9CA3AF",
                                lineHeight: 1.8,
                            }}
                        >
                            Be the first to hear about special offers,
                            new restaurants, and delicious deals.
                        </p>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Thank you for subscribing to GRABPANDA!");
                                e.currentTarget.reset();
                            }}
                            className="d-flex gap-2"
                        >
                            <input
                                type="email"
                                className="form-control shadow-none"
                                placeholder="Your email address"
                                aria-label="Your email address"
                                required
                                style={{
                                    minWidth: 0,
                                    background: "#1F2937",
                                    border: "1px solid #374151",
                                    color: "#FFFFFF",
                                    borderRadius: "10px",
                                    padding: "12px 14px",
                                    fontSize: "0.875rem",
                                }}
                            />

                            <button
                                type="submit"
                                className="btn d-inline-flex align-items-center justify-content-center gap-2 fw-bold"
                                onMouseEnter={() => setIsJoinHovered(true)}
                                onMouseLeave={() => setIsJoinHovered(false)}
                                style={{
                                    background: isJoinHovered ? "#264935" : "#315C43",
                                    color: "#FFFFFF",
                                    borderRadius: "10px",
                                    padding: "0 18px",
                                    border: "none",
                                    transition: "all 0.2s ease",
                                }}
                            >
                                Join <FiArrowRight />
                            </button>
                        </form>

                        <p
                            className="mt-2 mb-0"
                            style={{
                                fontSize: "0.75rem",
                                color: "#6B7280",
                            }}
                        >
                            No spam. Just good food and great deals.
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div
                    className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 py-4"
                    style={{
                        borderTop: "1px solid #273244",
                    }}
                >
                    <p
                        className="small mb-0 text-center text-md-start"
                        style={{ color: "#9CA3AF" }}
                    >
                        © {new Date().getFullYear()} GRABPANDA.
                        Made with{" "}
                        <FiHeart
                            className="mx-1"
                            style={{ color: "#315C43", verticalAlign: "-2px" }}
                        />{" "}
                        for food lovers.
                    </p>

                    <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-4">
                        <Link
                            to="/privacy"
                            className="gp-footer-link small"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            to="/terms"
                            className="gp-footer-link small"
                        >
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>

            {/* Footer Link Styles */}
            <style>{`
                .gp-footer-link {
                    color: #9CA3AF;
                    text-decoration: none;
                    font-size: 0.9rem;
                    transition: color 0.2s ease;
                }

                .gp-footer-link:hover {
                    color: #315C43;
                }

                footer input::placeholder {
                    color: #9CA3AF;
                    opacity: 1;
                }

                @media (max-width: 575.98px) {
                    footer .container {
                        padding-left: 20px;
                        padding-right: 20px;
                    }
                }
            `}</style>
        </footer>
    );
}