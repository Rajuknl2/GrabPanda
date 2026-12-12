import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    FiArrowRight,
    FiShoppingBag,
    FiLogOut,
    FiUser,
    FiChevronDown,
    FiClipboard,
    FiGrid,
    FiMenu,
    FiX

} from "react-icons/fi";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { totalItems } = useCart();
    const [username, setUsername] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const syncAuth = () => {
            const token =
                localStorage.getItem("accessToken") ||
                localStorage.getItem("token");

            const storedUsername = localStorage.getItem("username");
            const storedRoles = localStorage.getItem("roles");

            setUsername(token && storedUsername ? storedUsername : null);

            let roles: string[] = [];

            if (storedRoles) {
                try {
                    const parsed: unknown = JSON.parse(storedRoles);

                    if (Array.isArray(parsed)) {
                        roles = parsed.map(String);
                    } else if (typeof parsed === "string") {
                        roles = [parsed];
                    } else {
                        roles = [storedRoles];
                    }
                } catch {
                    roles = [storedRoles];
                }
            }

            setIsAdmin(
                roles.some((role) =>
                    role.toUpperCase().includes("ADMIN")
                )
            );
        };

        syncAuth();
        window.addEventListener("storage", syncAuth);

        return () => {
            window.removeEventListener("storage", syncAuth);
        };
    }, [location.pathname]);

    useEffect(() => {
        setMobileOpen(false);
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("username");
        localStorage.removeItem("roles");

        setUsername(null);
        setIsAdmin(false);
        setMobileOpen(false);

        navigate("/login");
    };

    const navLinkClass = (path: string) =>
        `nav-link px-3 py-2 fw-semibold ${
            location.pathname === path ? "gp-active" : "gp-nav-link"
        }`;

    return (
        <>
            <style>{`
                .gp-navbar {
                    background: rgba(255, 255, 255, 0.97);
                    border-bottom: 1px solid #f0f0f0;
                    box-shadow: 0 3px 18px rgba(25, 25, 25, 0.035);
                    z-index: 1030;
                }

                .gp-brand {
                    color: #17202a;
                    font-size: 1.55rem;
                    font-weight: 850;
                    letter-spacing: -1px;
                    text-decoration: none;
                    white-space: nowrap;
                }

                .gp-brand-orange {
                    color: #f4511e;
                }

                .gp-logo {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 43px;
                    height: 43px;
                    flex-shrink: 0;
                    border-radius: 14px;
                    background: #fff0e9;
                    font-size: 25px;
                    transition: transform .2s ease;
                }

                .gp-brand:hover .gp-logo {
                    transform: rotate(-7deg) scale(1.04);
                }

                .gp-nav-link {
                    position: relative;
                    color: #59616c !important;
                    transition: color .2s ease;
                }

                .gp-nav-link:hover,
                .gp-active {
                    color: #f4511e !important;
                }

                .gp-active::after {
                    content: "";
                    position: absolute;
                    left: 12px;
                    right: 12px;
                    bottom: -9px;
                    height: 3px;
                    border-radius: 10px;
                    background: #f4511e;
                }

                .gp-icon-btn {
                    width: 43px;
                    height: 43px;
                    border: 1px solid #ededed;
                    background: #fff;
                    color: #202833;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    transition: all .2s ease;
                }

                .gp-icon-btn:hover {
                    background: #fff1eb;
                    border-color: #ffd2c2;
                    color: #f4511e;
                }

                .gp-signup {
                    background: #f4511e;
                    color: #fff;
                    border: 1px solid #f4511e;
                    transition: all .2s ease;
                }

                .gp-signup:hover {
                    background: #d93c0d;
                    border-color: #d93c0d;
                    color: #fff;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 16px rgba(244, 81, 30, .2);
                }

                .gp-login {
                    border: 1px solid #e5e7eb;
                    background: #fff;
                    color: #252b33;
                    transition: all .2s ease;
                }

                .gp-login:hover {
                    border-color: #f4511e;
                    color: #f4511e;
                }

                .gp-profile {
                    background: #fff;
                    border: 1px solid #e9e9e9;
                    color: #202833;
                }

                .gp-profile:hover,
                .gp-profile:focus {
                    background: #fff8f5;
                    border-color: #ffd6c7;
                }

                .gp-dropdown {
                    min-width: 220px;
                    border: 1px solid #f0f0f0 !important;
                    border-radius: 15px !important;
                    box-shadow: 0 14px 35px rgba(20, 20, 20, .10);
                    padding: 8px;
                }

                .gp-dropdown .dropdown-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 12px;
                    border-radius: 9px;
                    font-size: .9rem;
                }

                .gp-dropdown .dropdown-item:hover {
                    background: #fff0e9;
                    color: #e74613;
                }

                .gp-cart-count {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    min-width: 19px;
                    height: 19px;
                    padding: 0 5px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border: 2px solid white;
                    border-radius: 50px;
                    background: #f4511e;
                    color: white;
                    font-size: 10px;
                    font-weight: 800;
                }

                .gp-mobile-toggle {
                    width: 42px;
                    height: 42px;
                    border: 1px solid #eee;
                    border-radius: 12px;
                    background: white;
                    color: #202833;
                }

                @media (max-width: 991.98px) {
                    .gp-active::after {
                        display: none;
                    }

                    .gp-navbar .navbar-collapse {
                        padding: 12px 0 8px;
                    }

                    .gp-navbar .navbar-nav {
                        gap: 3px !important;
                    }

                    .gp-navbar .nav-link {
                        padding: 11px 12px !important;
                        border-radius: 9px;
                    }

                    .gp-active {
                        background: #fff0e9;
                    }

                    .gp-actions {
                        padding-top: 12px;
                        border-top: 1px solid #f0f0f0;
                    }
                }

                @media (max-width: 380px) {
                    .gp-brand {
                        font-size: 1.28rem;
                    }

                    .gp-logo {
                        width: 37px;
                        height: 37px;
                        border-radius: 12px;
                        font-size: 22px;
                    }
                }
            `}</style>

            <nav className="navbar navbar-expand-lg sticky-top gp-navbar py-3">
                <div className="container px-3 px-lg-4">
                    {/* Brand */}
                    <Link
                        to="/"
                        className="gp-brand d-flex align-items-center gap-2 me-lg-4"
                        aria-label="GRABPANDA home"
                    >
                        <span className="gp-logo">                                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 128 128"><path fill="#4D4D4D" d="M63.99 16.83c-11.4-.29-20.55 4.65-20.55 4.65S31.82 4.11 15.42 16.41c-16.89 12.67-.99 30.83-.99 30.83S2.91 61.36 3.88 79.34c1.04 19.28 11.26 42.02 61.38 41.18s58.82-22.74 58.71-41.74c-.11-18.3-8.73-29-8.73-29s15.63-17.03 2.53-30.41s-28.02 4.65-28.02 4.65s-9.29-6.77-25.76-7.19"/><path fill="#FFF" d="M63.47 20.51c-9.45 0-21.02 1.95-36.64 17.15S3.74 70.75 8.39 88.21s18.72 29.42 56.73 29s50.64-11.66 54.76-30.97c1.54-7.22.98-19.73-5.35-31.53c-8.3-15.49-26.96-34.2-51.06-34.2"/><path fill="#4D4D4D" d="M53.53 49.87c-7.77-4.74-15.86.28-21.96 8.54c-5.32 7.2-10.72 9.56-11.17 17.08c-.38 6.29 4.32 15.3 14.08 15.3c8.92 0 10.89-8.45 15.02-14.17c4.12-5.73 15.65-19.66 4.03-26.75m18.96 1.69c-5.06 4.6-4.04 12.2-.28 16.99s6.09 7.46 7.7 10.42c2.11 3.89 9.61 18.31 21.68 8.82c12.29-9.67 3.03-21.47.19-24.4c-1.11-1.14-11.12-11.64-13.05-13.23c-2.49-2.07-9.02-5.17-16.24 1.4"/><path fill="#040301" d="M93.6 67.04c.32 4.99-1.41 9.29-5.82 9.67c-4.29.36-8.16-3.41-8.92-8.35c-.75-4.94 1.6-9.01 6.29-9.2c4.31-.17 8.08 2.06 8.45 7.88m-46.55 6.1c-2.36 3.51-7.43 4.3-11.17 1.5c-2.63-1.97-3.22-7.63-.84-11.73c2.51-4.33 7.62-4.94 11.43-2.24c3.02 2.15 3.87 7.59.58 12.47"/><path fill="#E0E0E0" d="M81.31 63.48c-1.07 2.6-.38 6.01 1.6 5.91c2.53-.12 1.69-2.25 2.53-3.28s2.35-3.19.75-4.41c-2.01-1.55-4.22.18-4.88 1.78m-44.11-.57c-1.77 2.8-1.39 5.24-.38 6.1c1.55 1.31 3.43-.52 4.65-2.77s2.77-4.18.89-5.58c-1.33-.99-4.04.47-5.16 2.25"/><path fill="#030200" d="M63.67 81.4c-5.63.07-12.29 3.85-12.39 5.73c-.09 1.88 2.82 4.04 4.79 5.54c1.47 1.12 4.69 2.91 4.41 3.85s-2.45 1.99-4.79 2.25c-3.1.35-7.17-2.39-8.17-3.1c-1.2-.84-3.94.35-2.67 2.82c1.26 2.45 3.71 4.06 6.34 4.72c2.84.71 4.41.54 4.41.54s2.74 3.9 7.88 4.32c5.82.47 8.63-4.69 8.63-4.69s3.53.55 5.82-.28c3.1-1.13 4.29-3.12 5.07-4.69c.9-1.83-.33-4.42-3.28-2.53c-2.35 1.5-3.47 3.19-8.12 2.98c-2.88-.13-4.08-1.95-4.08-2.7s3.47-2.82 5.54-4.32c2.08-1.52 3.66-3.19 3.75-4.6c.09-1.43-5.73-5.93-13.14-5.84"/><path fill="#FDA4A5" d="M63.99 99.4s-1.36 1.71-1.92 2.09s-2.44 1.43-2.44 1.43s1.44 1.61 3.31 1.83c3.59.42 5.07-1.62 5.07-1.62s-.82-.66-1.76-1.34c-.86-.62-2.26-2.39-2.26-2.39"/></svg>
</span>
                        <span>
                            GRAB<span className="gp-brand-orange">PANDA</span>
                        </span>
                    </Link>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        className="gp-mobile-toggle d-lg-none ms-auto d-flex align-items-center justify-content-center"
                        aria-label={mobileOpen ? "Close menu" : "Open menu"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((open) => !open)}
                    >
                        {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                    </button>

                    {/* Navigation */}
                    <div
                        className={`navbar-collapse ${
                            mobileOpen ? "d-block" : "d-none"
                        } d-lg-flex`}
                    >
                        <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-3 my-3 my-lg-0">
                            <li className="nav-item">
                                <Link className={navLinkClass("/")} to="/">
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    className={navLinkClass("/categories")}
                                    to="/categories"
                                >
                                    Categories
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link
                                    className={navLinkClass("/restaurants")}
                                    to="/restaurants"
                                >
                                    Restaurants
                                </Link>
                            </li>

                            {username && !isAdmin && (
                                <li className="nav-item">
                                    <Link
                                        className={navLinkClass("/my-orders")}
                                        to="/my-orders"
                                    >

                                        My Orders
                                    </Link>
                                </li>
                            )}

                            {!username && (
                                <li className="nav-item">
                                    <Link
                                        className={navLinkClass("/track-order")}
                                        to="/my-orders"
                                    >
                                        Track Order
                                    </Link>
                                </li>
                            )}
                        </ul>

                        {/* Actions */}
                        <div className="gp-actions d-flex align-items-center gap-2 gap-lg-3 flex-wrap">
                            {!isAdmin && (
                                <Link
                                    to="/cart"
                                    className="gp-icon-btn rounded-circle position-relative text-decoration-none"
                                    aria-label={`Shopping cart, ${totalItems} items`}
                                >
                                    <FiShoppingBag size={19} />

                                    {totalItems > 0 && (
                                        <span className="gp-cart-count">
                                            {totalItems > 99 ? "99+" : totalItems}
                                        </span>
                                    )}
                                </Link>
                            )}

                            {username ? (
                                <div className="dropdown">
                                    <button
                                        type="button"
                                        className="btn gp-profile rounded-pill d-flex align-items-center gap-2 px-2 px-sm-3 py-2"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <span
                                            className="rounded-circle d-flex align-items-center justify-content-center fw-bold text-white"
                                            style={{
                                                width: 31,
                                                height: 31,
                                                flexShrink: 0,
                                                background: isAdmin
                                                    ? "#263342"
                                                    : "#f4511e",
                                            }}
                                        >
                                            {username.charAt(0).toUpperCase()}
                                        </span>

                                        <span className="fw-semibold small text-truncate" style={{ maxWidth: 110 }}>
                                            {username}
                                        </span>

                                        <FiChevronDown size={15} />
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end gp-dropdown mt-2">
                                        <li className="px-3 pt-2 pb-2">
                                            <div className="fw-bold text-dark">
                                                {username}
                                            </div>
                                            <small className="text-secondary">
                                                {isAdmin ? "Administrator" : "Welcome back!"}
                                            </small>
                                        </li>

                                        <li><hr className="dropdown-divider" /></li>

                                        {isAdmin ? (
                                            <li>
                                                <Link
                                                    className="dropdown-item"
                                                    to="/admin/dashboard"
                                                >
                                                    <FiGrid size={17} />
                                                    Admin Dashboard
                                                </Link>
                                            </li>
                                        ) : (
                                            <>
                                                <li>
                                                    <Link
                                                        className="dropdown-item"
                                                        to="/profile"
                                                    >
                                                        <FiUser size={17} />
                                                        My Profile
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link
                                                        className="dropdown-item"
                                                        to="/my-orders"
                                                    >
                                                        <FiClipboard size={17} />
                                                        My Orders
                                                    </Link>
                                                </li>
                                            </>
                                        )}

                                        <li><hr className="dropdown-divider" /></li>

                                        <li>
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="dropdown-item text-danger"
                                            >
                                                <FiLogOut size={17} />
                                                Log out
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="btn gp-login rounded-pill px-3 px-lg-4 py-2 fw-semibold"
                                    >
                                        Log in
                                    </Link>

                                    <Link
                                        to="/register"
                                        className="btn gp-signup rounded-pill px-3 px-lg-4 py-2 fw-bold d-inline-flex align-items-center justify-content-center gap-2"
                                    >
                                        Sign up
                                        <FiArrowRight size={16} />
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}
