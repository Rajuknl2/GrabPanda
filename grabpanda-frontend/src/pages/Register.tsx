import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FiUser,
    FiMail,
    FiLock,
    FiPhone,
    FiMapPin,
    FiArrowRight,
    FiShield,
    FiCheckCircle,
    FiAlertCircle,
    FiEye,
    FiEyeOff,
} from "react-icons/fi";
import api from "../api/axios";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        phoneNumber: "",
        address: "",
    });

    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const [isBtnHovered, setIsBtnHovered] = useState(false);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            await api.post("/auth/register", form);

            setSuccess("Account created successfully! Redirecting to login...");

            setTimeout(() => {
                navigate("/login", { replace: true });
            }, 1200);
        } catch (err: any) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Registration failed. Please check your details and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="min-vh-100 d-flex align-items-center justify-content-center py-5"
            style={{
                background: "radial-gradient(circle at top left, #F2F7F3, #E5EFE7)",
            }}
        >
            <div className="container py-3">
                <div className="row justify-content-center align-items-center g-4 g-lg-5">

                    {/* Left Branding Hero (Hidden on Mobile) */}
                    <div className="col-lg-6 col-xl-6 d-none d-lg-block">
                        <div className="pe-xl-5">
                            <div
                                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4 shadow-sm"
                                style={{
                                    background: "#FFFFFF",
                                    color: "#315C43",
                                    border: "1px solid #E1EDE3",
                                }}
                            >
                                <FiShield className="fs-6" />
                                <span className="small fw-bold text-uppercase" style={{ letterSpacing: "0.8px" }}>
                                    Your Food, Your Way
                                </span>
                            </div>

                            <h1
                                className="display-4 fw-black mb-4"
                                style={{
                                    color: "#111827",
                                    letterSpacing: "-2px",
                                    lineHeight: 1.15,
                                    fontWeight: 800,
                                }}
                            >
                                Good food. <br />
                                Great moments. <br />
                                <span style={{ color: "#315C43" }}>Delivered fast.</span>
                            </h1>

                            <p
                                className="fs-5 mb-5"
                                style={{
                                    color: "#4B5563",
                                    lineHeight: 1.7,
                                    maxWidth: "480px",
                                }}
                            >
                                Join GRABPANDA and explore thousands of dishes from top local restaurants right at your doorstep.
                            </p>

                            <div className="d-flex flex-column gap-3">
                                {[
                                    "Discover top local restaurants",
                                    "Order your favorite dishes seamlessly",
                                    "Live order tracking & prompt support",
                                ].map((feature) => (
                                    <div key={feature} className="d-flex align-items-center gap-3">
                                        <div
                                            className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                            style={{
                                                width: 32,
                                                height: 32,
                                                background: "#315C43",
                                                color: "#FFFFFF",
                                            }}
                                        >
                                            <FiCheckCircle size={16} />
                                        </div>
                                        <span className="fw-semibold" style={{ color: "#1F2937", fontSize: "1.05rem" }}>
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Form Card */}
                    <div className="col-12 col-md-10 col-lg-6 col-xl-5">
                        <div
                            className="card border-0 p-4 p-sm-5 bg-white"
                            style={{
                                borderRadius: "28px",
                                boxShadow: "0 25px 60px -15px rgba(24, 50, 35, 0.12)",
                            }}
                        >
                            {/* Logo Link */}
                            <Link
                                to="/"
                                className="text-decoration-none d-inline-flex align-items-center gap-2 mb-4"
                            >
                                <div
                                    className="d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                                    style={{
                                        width: 40,
                                        height: 40,
                                        background: "#315C43",
                                        color: "#FFFFFF",
                                        fontWeight: 800,
                                        fontSize: 20,
                                    }}
                                >
                                    G
                                </div>
                                <span
                                    className="fw-bold fs-4"
                                    style={{ color: "#111827", letterSpacing: "-0.8px" }}
                                >
                                    GRAB<span style={{ color: "#315C43" }}>PANDA</span>
                                </span>
                            </Link>

                            <h2
                                className="fw-bold mb-1"
                                style={{
                                    color: "#111827",
                                    letterSpacing: "-1px",
                                    fontSize: "1.75rem",
                                }}
                            >
                                Create an account
                            </h2>

                            <p className="text-muted small mb-4">
                                Enter your details below to get started with your orders.
                            </p>

                            {/* Notifications */}
                            {error && (
                                <div
                                    className="alert border-0 d-flex align-items-center gap-2 rounded-4 p-3 mb-4"
                                    style={{ background: "#FEE2E2", color: "#991B1B" }}
                                    role="alert"
                                >
                                    <FiAlertCircle className="flex-shrink-0 fs-5" />
                                    <div className="small fw-medium">{error}</div>
                                </div>
                            )}

                            {success && (
                                <div
                                    className="alert border-0 d-flex align-items-center gap-2 rounded-4 p-3 mb-4"
                                    style={{ background: "#D1FAE5", color: "#065F46" }}
                                    role="alert"
                                >
                                    <FiCheckCircle className="flex-shrink-0 fs-5" />
                                    <div className="small fw-medium">{success}</div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                {/* Username */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">Username</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light focus-within">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiUser />
                                        </span>
                                        <input
                                            name="username"
                                            type="text"
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="johndoe"
                                            value={form.username}
                                            onChange={handleChange}
                                            minLength={3}
                                            maxLength={50}
                                            autoComplete="username"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">Email address</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiMail />
                                        </span>
                                        <input
                                            name="email"
                                            type="email"
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="you@example.com"
                                            value={form.email}
                                            onChange={handleChange}
                                            maxLength={100}
                                            autoComplete="email"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Phone Number */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">Phone number</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiPhone />
                                        </span>
                                        <input
                                            name="phoneNumber"
                                            type="tel"
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="+1 (555) 000-0000"
                                            value={form.phoneNumber}
                                            onChange={handleChange}
                                            maxLength={20}
                                            autoComplete="tel"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">Delivery address</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiMapPin />
                                        </span>
                                        <input
                                            name="address"
                                            type="text"
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="123 Main Street, Apt 4B"
                                            value={form.address}
                                            onChange={handleChange}
                                            maxLength={255}
                                            autoComplete="street-address"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label className="form-label fw-semibold small text-secondary">Password</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiLock />
                                        </span>
                                        <input
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="At least 8 characters"
                                            value={form.password}
                                            onChange={handleChange}
                                            minLength={8}
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="btn bg-transparent border-0 pe-3 text-muted shadow-none"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <FiEyeOff /> : <FiEye />}
                                        </button>
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-4">
                                    <label className="form-label fw-semibold small text-secondary">Confirm password</label>
                                    <div className="input-group border rounded-4 overflow-hidden bg-light">
                                        <span className="input-group-text bg-transparent border-0 ps-3 text-muted">
                                            <FiLock />
                                        </span>
                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            className="form-control border-0 bg-transparent shadow-none py-2 ps-2"
                                            placeholder="Re-enter your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="btn bg-transparent border-0 pe-3 text-muted shadow-none"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                                        </button>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    onMouseEnter={() => setIsBtnHovered(true)}
                                    onMouseLeave={() => setIsBtnHovered(false)}
                                    className="btn w-100 rounded-pill py-3 fw-semibold shadow-sm d-flex align-items-center justify-content-center gap-2"
                                    style={{
                                        background: isBtnHovered ? "#264935" : "#315C43",
                                        color: "#FFFFFF",
                                        border: "none",
                                        transition: "all 0.2s ease-in-out",
                                        transform: isBtnHovered ? "translateY(-1px)" : "none",
                                    }}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                                            <span>Creating account...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Create account</span>
                                            <FiArrowRight />
                                        </>
                                    )}
                                </button>
                            </form>

                            {/* Footer Links */}
                            <p className="text-center text-muted small mt-4 mb-0">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="fw-semibold text-decoration-none"
                                    style={{ color: "#315C43" }}
                                >
                                    Log in
                                </Link>
                            </p>

                            <p className="text-center text-muted small mt-3 mb-0" style={{ fontSize: "0.8rem" }}>
                                By signing up, you agree to our terms & privacy policy.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}