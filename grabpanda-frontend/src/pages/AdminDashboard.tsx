import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
    FiActivity,
    FiAlertCircle,
    FiArrowRight,
    FiCheckCircle,
    FiChevronRight,
    FiClock,
    FiCoffee,
    FiGrid,
    FiLogOut,
    FiMenu,
    FiPlus,
    FiRefreshCw,
    FiSearch,
    FiShield,
    FiShoppingBag,
    FiTag,
    FiToggleLeft,
    FiToggleRight,
    FiTruck,
    FiUsers,
    FiX,
} from "react-icons/fi";
import api from "../api/axios";

type TabKey =
    | "dashboard"
    | "users"
    | "restaurants"
    | "foods"
    | "categories"
    | "orders";

type DashboardStats = {
    totalUsers: number;
    totalRestaurants: number;
    totalFoods: number;
    totalOrders: number;
    pendingOrders: number;
    deliveredOrders: number;
    totalReviews: number;
};

type AdminUser = {
    id: number | string;
    username: string;
    email: string;
    phoneNumber?: string | null;
    enabled: boolean;
    roles?: string[];
};

type AdminOrder = {
    orderId: string;
    orderDate?: string;
    orderStatus: string;
    totalAmount?: number;
    deliveryFee?: number;
    deliveryAddress?: string;
    items?: any[];
};

type Feedback = {
    type: "success" | "danger" | "warning" | "info";
    message: string;
};

type RestaurantRequest = {
    restaurantName: string;
    address: string;
    phoneNumber: string;
    ownerId: string;
};

type FoodRequest = {
    foodName: string;
    price: string;
    description: string;
    restaurantId: string;
    categoryId: string;
};

const EMPTY_STATS: DashboardStats = {
    totalUsers: 0,
    totalRestaurants: 0,
    totalFoods: 0,
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    totalReviews: 0,
};

const INITIAL_RESTAURANT: RestaurantRequest = {
    restaurantName: "",
    address: "",
    phoneNumber: "",
    ownerId: "",
};

const INITIAL_FOOD: FoodRequest = {
    foodName: "",
    price: "",
    description: "",
    restaurantId: "",
    categoryId: "",
};

const NAV_ITEMS: {
    key: TabKey;
    label: string;
    icon: typeof FiGrid;
}[] = [
    { key: "dashboard", label: "Dashboard", icon: FiGrid },
    { key: "users", label: "Users", icon: FiUsers },
    { key: "restaurants", label: "Restaurants", icon: FiShoppingBag },
    { key: "foods", label: "Food items", icon: FiCoffee },
    { key: "categories", label: "Categories", icon: FiTag },
    { key: "orders", label: "Orders", icon: FiTruck },
];

const formatNumber = (value: number) =>
    new Intl.NumberFormat().format(value ?? 0);

const getErrorMessage = (error: unknown, fallback: string) => {
    const responseMessage = (
        error as {
            response?: {
                data?: {
                    message?: string;
                    error?: string;
                };
            };
            message?: string;
        }
    )?.response?.data;

    return (
        responseMessage?.message ||
        responseMessage?.error ||
        (error as { message?: string })?.message ||
        fallback
    );
};

function FeedbackAlert({
                           feedback,
                           onClose,
                       }: {
    feedback: Feedback;
    onClose: () => void;
}) {
    const icon =
        feedback.type === "success" ? (
            <FiCheckCircle />
        ) : feedback.type === "danger" ? (
            <FiAlertCircle />
        ) : (
            <FiActivity />
        );

    return (
        <div
            className={`alert alert-${feedback.type} d-flex align-items-start gap-2 rounded-4 border-0 shadow-sm mb-4`}
            role="alert"
        >
            <span className="fs-5 mt-1">{icon}</span>
            <div className="flex-grow-1">{feedback.message}</div>
            <button
                type="button"
                className="btn btn-sm p-1 border-0"
                onClick={onClose}
                aria-label="Dismiss message"
            >
                <FiX />
            </button>
        </div>
    );
}

function SectionHeading({
                            eyebrow,
                            title,
                            description,
                            action,
                        }: {
    eyebrow: string;
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
            <div>
                <div className="small text-success fw-bold text-uppercase mb-2" style={{ letterSpacing: "1px" }}>
                    {eyebrow}
                </div>
                <h2 className="h3 fw-bold text-dark mb-1">{title}</h2>
                <p className="text-secondary mb-0">{description}</p>
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
        </div>
    );
}

function StatCard({
                      title,
                      value,
                      description,
                      icon,
                      color,
                  }: {
    title: string;
    value: number;
    description: string;
    icon: React.ReactNode;
    color: "success" | "primary" | "warning" | "info";
}) {
    const iconBackground: Record<string, string> = {
        success: "bg-success-subtle text-success",
        primary: "bg-primary-subtle text-primary",
        warning: "bg-warning-subtle text-warning-emphasis",
        info: "bg-info-subtle text-info-emphasis",
    };

    return (
        <div className="col-12 col-sm-6 col-xl-3">
            <div className="card h-100 border-0 shadow-sm rounded-4 transition-all">
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                        <div className="text-secondary small fw-semibold">
                            {title}
                        </div>
                        <div
                            className={`rounded-3 d-flex align-items-center justify-content-center ${iconBackground[color]}`}
                            style={{ width: 46, height: 46 }}
                        >
                            <span className="fs-5">{icon}</span>
                        </div>
                    </div>

                    <div className="display-6 fw-bold text-dark mb-1">
                        {formatNumber(value)}
                    </div>

                    <div className="small text-muted">{description}</div>
                </div>
            </div>
        </div>
    );
}

export default function AdminDashboard() {
    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
    const [stats, setStats] = useState<DashboardStats>(EMPTY_STATS);
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [orders, setOrders] = useState<AdminOrder[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [orderSearchTerm, setOrderSearchTerm] = useState("");

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [updatingUserId, setUpdatingUserId] = useState<string | number | null>(null);
    const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

    const [apiConnected, setApiConnected] = useState(false);
    const [feedback, setFeedback] = useState<Feedback | null>(null);

    // Modal States
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showRestaurantModal, setShowRestaurantModal] = useState(false);
    const [showFoodModal, setShowFoodModal] = useState(false);

    const [categoryName, setCategoryName] = useState("");
    const [restaurantRequest, setRestaurantRequest] = useState<RestaurantRequest>(INITIAL_RESTAURANT);
    const [foodRequest, setFoodRequest] = useState<FoodRequest>(INITIAL_FOOD);

    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    const loadDashboard = async (showRefresh = false) => {
        if (showRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const [dashboardResponse, usersResponse] = await Promise.all([
                api.get<DashboardStats>("/admin/dashboard"),
                api.get<AdminUser[]>("/admin/users"),
            ]);

            setStats({
                ...EMPTY_STATS,
                ...dashboardResponse.data,
            });

            setUsers(
                Array.isArray(usersResponse.data) ? usersResponse.data : []
            );

            // Load orders using the correct /api/admin/orders endpoint route
            try {
                const ordersResponse = await api.get<AdminOrder[]>("/admin/orders");
                const responseData = ordersResponse.data;

                const orderList = Array.isArray(responseData)
                    ? responseData
                    : Array.isArray((responseData as any)?.content)
                        ? (responseData as any).content
                        : Array.isArray((responseData as any)?.data)
                            ? (responseData as any).data
                            : [];

                setOrders(orderList);
                setApiConnected(true);
            } catch (error) {
                setOrders([]);
                setFeedback({
                    type: "danger",
                    message: `Failed to load orders: ${getErrorMessage(
                        error,
                        "Check the /api/admin/orders endpoint and admin security role."
                    )}`,
                });
            }

            if (showRefresh) {
                setFeedback({
                    type: "success",
                    message: "Dashboard and orders data refreshed successfully.",
                });
            }
        } catch (error) {
            setApiConnected(false);
            setFeedback({
                type: "danger",
                message: getErrorMessage(
                    error,
                    "Unable to load admin data. Check your backend server and login session."
                ),
            });
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        void loadDashboard();
    }, []);

    const filteredUsers = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();
        if (!query) return users;

        return users.filter((user) => {
            const searchableText = [
                user.username,
                user.email,
                user.phoneNumber ?? "",
                ...(user.roles ?? []),
            ]
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [users, searchTerm]);

    const filteredOrders = useMemo(() => {
        const query = orderSearchTerm.trim().toLowerCase();
        if (!query) return orders;

        return orders.filter((order) => {
            const searchableText = [
                order.orderId,
                order.deliveryAddress ?? "",
                order.orderStatus ?? "",
            ]
                .join(" ")
                .toLowerCase();

            return searchableText.includes(query);
        });
    }, [orders, orderSearchTerm]);

    const activeUsers = users.filter((user) => user.enabled).length;
    const disabledUsers = users.length - activeUsers;

    const pendingOrdersCount = orders.filter(
        (o) => (o.orderStatus || "").toUpperCase() === "PENDING"
    ).length;

    const successOrdersCount = orders.filter(
        (o) => ["SUCCESS", "DELIVERED", "ACCEPTED", "COMPLETED"].includes((o.orderStatus || "").toUpperCase())
    ).length;

    const pendingPercentage =
        stats.totalOrders > 0
            ? Math.min(100, Math.round((stats.pendingOrders / stats.totalOrders) * 100))
            : 0;

    const deliveredPercentage =
        stats.totalOrders > 0
            ? Math.min(100, Math.round((stats.deliveredOrders / stats.totalOrders) * 100))
            : 0;

    const handleTabChange = (tab: TabKey) => {
        setActiveTab(tab);
        setMobileNavOpen(false);
        setFeedback(null);
    };

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleToggleUser = async (user: AdminUser) => {
        const nextEnabled = !user.enabled;
        setUpdatingUserId(user.id);
        setFeedback(null);

        try {
            await api.patch(`/admin/users/${user.id}/enabled?enabled=${nextEnabled}`);

            setUsers((previousUsers) =>
                previousUsers.map((item) =>
                    item.id === user.id ? { ...item, enabled: nextEnabled } : item
                )
            );

            setFeedback({
                type: "success",
                message: `${user.username} has been ${nextEnabled ? "enabled" : "disabled"} successfully.`,
            });
        } catch (error) {
            setFeedback({
                type: "danger",
                message: getErrorMessage(error, "Unable to update this user."),
            });
        } finally {
            setUpdatingUserId(null);
        }
    };
    const handleAcceptOrder = async (orderId: string) => {
        setUpdatingOrderId(orderId);
        setFeedback(null);

        try {
            // Use /admin/orders (WITHOUT leading /api because axios baseURL already includes /api)
            await api.patch(`/admin/orders/${orderId}/status?status=SUCCESS`);

            setOrders((previousOrders) =>
                previousOrders.map((order) =>
                    order.orderId === orderId ? { ...order, orderStatus: "SUCCESS" } : order
                )
            );

            setStats((previousStats) => ({
                ...previousStats,
                pendingOrders: Math.max(0, previousStats.pendingOrders - 1),
                deliveredOrders: previousStats.deliveredOrders + 1,
            }));

            setFeedback({
                type: "success",
                message: `Order #${orderId.slice(0, 8)} accepted successfully. Customer view updated to success!`,
            });
        } catch (error) {
            setFeedback({
                type: "danger",
                message: getErrorMessage(error, "Unable to accept this order."),
            });
        } finally {
            setUpdatingOrderId(null);
        }
    };

    const handleCreateCategory = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const trimmedName = categoryName.trim();

        if (!trimmedName) {
            setFeedback({ type: "warning", message: "Please enter a category name." });
            return;
        }

        setSubmitting(true);
        setFeedback(null);

        try {
            await api.post("/admin/categories", { categoryName: trimmedName });
            setCategoryName("");
            setShowCategoryModal(false);
            setFeedback({ type: "success", message: `Category "${trimmedName}" created successfully.` });
            await loadDashboard(true);
        } catch (error) {
            setFeedback({
                type: "danger",
                message: getErrorMessage(error, "Unable to create category."),
            });
        } finally {
            setSubmitting(false);
        }
    };

    const handleCreateRestaurant = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setSubmitting(true);
        setFeedback(null);

        try {
            await api.post("/admin/restaurants", {
                restaurantName: restaurantRequest.restaurantName.trim(),
                address: restaurantRequest.address.trim(),
                phoneNumber: restaurantRequest.phoneNumber.trim(),
                ownerId: restaurantRequest.ownerId.trim(),
            });

            setRestaurantRequest(INITIAL_RESTAURANT);
            setShowRestaurantModal(false);
            setFeedback({ type: "success", message: "Restaurant created successfully." });
            await loadDashboard(true);
        } catch (error) {
            setFeedback({
                type: "danger",
                message: getErrorMessage(error, "Unable to create restaurant. Please check the owner ID."),
            });
        } finally {
            setSubmitting(false);
        }
    };

    const handleCreateFood = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const priceStr = String(foodRequest.price ?? "").trim();

        if (Number(priceStr) < 0 || priceStr === "") {
            setFeedback({ type: "warning", message: "Please enter a valid food price." });
            return;
        }

        setSubmitting(true);
        setFeedback(null);

        try {
            await api.post("/admin/foods", {
                foodName: foodRequest.foodName.trim(),
                price: Number(priceStr),
                description: foodRequest.description.trim(),
                restaurantId: foodRequest.restaurantId.trim(),
                categoryId: foodRequest.categoryId.trim(),
            });

            setFoodRequest(INITIAL_FOOD);
            setShowFoodModal(false);
            setFeedback({ type: "success", message: "Food item created successfully." });
            await loadDashboard(true);
        } catch (error) {
            setFeedback({
                type: "danger",
                message: getErrorMessage(
                    error,
                    "Unable to create food item. Please check restaurant and category IDs."
                ),
            });
        } finally {
            setSubmitting(false);
        }
    };

    const renderSidebarContent = () => (
        <>
            <div className="d-flex align-items-center gap-3 px-4 py-4">
                <div
                    className="bg-success text-white rounded-3 d-flex align-items-center justify-content-center shadow-sm"
                    style={{ width: 46, height: 46, flexShrink: 0 }}
                >
                    <FiShoppingBag size={23} />
                </div>

                <div className="min-w-0">
                    <div className="fw-bold fs-5 text-dark">
                        GRAB<span className="text-success">PANDA</span>
                    </div>
                    <div className="small text-secondary">Admin workspace</div>
                </div>
            </div>

            <div className="px-3 pt-3">
                <div className="text-uppercase small text-secondary fw-bold px-3 mb-3" style={{ fontSize: "0.75rem" }}>
                    Workspace
                </div>

                <nav className="nav nav-pills flex-column gap-2">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        const active = activeTab === item.key;

                        return (
                            <button
                                key={item.key}
                                type="button"
                                onClick={() => handleTabChange(item.key)}
                                className={`nav-link d-flex align-items-center gap-3 text-start rounded-3 px-3 py-3 transition-all ${
                                    active
                                        ? "active bg-success text-white shadow-sm fw-bold"
                                        : "text-secondary hover-bg-light"
                                }`}
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>
                                {active && <FiChevronRight className="ms-auto" />}
                            </button>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-3">
                <div className="bg-light rounded-4 p-3 mb-3">
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <FiShield className="text-success" size={19} />
                        <span className="fw-semibold small">Admin Security</span>
                    </div>
                    <p className="text-secondary small mb-0" style={{ fontSize: "0.8rem" }}>
                        Manage platform activities safely.
                    </p>
                </div>

                <button
                    type="button"
                    className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 rounded-3 py-2 fw-semibold"
                    onClick={handleLogout}
                >
                    <FiLogOut />
                    Sign out
                </button>
            </div>
        </>
    );

    return (
        <div className="container-fluid p-0 bg-light min-vh-100">
            <div className="row g-0 min-vh-100">
                {/* Desktop sidebar */}
                <aside
                    className="col-lg-3 col-xl-2 d-none d-lg-flex flex-column bg-white border-end shadow-sm"
                    style={{ minHeight: "100vh", maxWidth: "280px", zIndex: 10 }}
                >
                    {renderSidebarContent()}
                </aside>

                {/* Main content */}
                <main className="col min-vh-100">
                    {/* Top header */}
                    <header className="bg-white border-bottom sticky-top shadow-xs">
                        <div className="px-3 px-md-4 px-xl-5 py-3">
                            <div className="d-flex justify-content-between align-items-center gap-3">
                                <div className="d-flex align-items-center gap-3">
                                    <button
                                        type="button"
                                        className="btn btn-light border d-lg-none rounded-3"
                                        onClick={() => setMobileNavOpen(!mobileNavOpen)}
                                        aria-label="Toggle navigation"
                                    >
                                        {mobileNavOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                                    </button>

                                    <div>
                                        <div className="small text-muted mb-0" style={{ fontSize: "0.75rem" }}>
                                            GRABPANDA / ADMIN PORTAL
                                        </div>
                                        <h1 className="h5 fw-bold mb-0 text-dark">
                                            {NAV_ITEMS.find((item) => item.key === activeTab)?.label ?? "Dashboard"}
                                        </h1>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-2 gap-md-3">
                                    <span
                                        className={`badge rounded-pill px-3 py-2 d-none d-sm-inline-flex align-items-center gap-2 ${
                                            apiConnected
                                                ? "bg-success-subtle text-success"
                                                : "bg-warning-subtle text-warning-emphasis"
                                        }`}
                                    >
                                        <span
                                            className={`rounded-circle ${apiConnected ? "bg-success" : "bg-warning"}`}
                                            style={{ width: 7, height: 7 }}
                                        />
                                        {apiConnected ? "API Connected" : "Connecting..."}
                                    </span>

                                    <button
                                        type="button"
                                        className="btn btn-light border rounded-3 d-flex align-items-center gap-2 px-3"
                                        onClick={() => void loadDashboard(true)}
                                        disabled={refreshing || loading}
                                        title="Refresh data"
                                    >
                                        <FiRefreshCw className={refreshing ? "spinner-border spinner-border-sm" : ""} />
                                        <span className="d-none d-md-inline small fw-semibold">Refresh</span>
                                    </button>

                                    <div
                                        className="rounded-circle bg-success text-white fw-bold d-flex align-items-center justify-content-center shadow-sm"
                                        style={{ width: 40, height: 40, flexShrink: 0 }}
                                        title="Administrator"
                                    >
                                        A
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Mobile navigation */}
                        {mobileNavOpen && (
                            <div className="d-lg-none border-top p-3 bg-white shadow">
                                <nav className="nav nav-pills flex-column gap-2">
                                    {NAV_ITEMS.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <button
                                                key={item.key}
                                                type="button"
                                                onClick={() => handleTabChange(item.key)}
                                                className={`nav-link d-flex align-items-center gap-3 text-start rounded-3 ${
                                                    activeTab === item.key ? "active bg-success text-white" : "text-secondary"
                                                }`}
                                            >
                                                <Icon size={18} />
                                                {item.label}
                                            </button>
                                        );
                                    })}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="nav-link text-danger d-flex align-items-center gap-3 text-start"
                                    >
                                        <FiLogOut />
                                        Sign out
                                    </button>
                                </nav>
                            </div>
                        )}
                    </header>

                    <div className="px-3 px-md-4 px-xl-5 py-4 py-xl-5">
                        {feedback && (
                            <FeedbackAlert feedback={feedback} onClose={() => setFeedback(null)} />
                        )}

                        {loading ? (
                            <div
                                className="d-flex flex-column align-items-center justify-content-center text-center py-5"
                                style={{ minHeight: "55vh" }}
                            >
                                <div className="spinner-border text-success mb-3" role="status" aria-label="Loading" />
                                <h2 className="h5 fw-bold">Loading dashboard</h2>
                                <p className="text-secondary mb-0">Synchronizing platform data...</p>
                            </div>
                        ) : (
                            <>
                                {/* Dashboard Tab */}
                                {activeTab === "dashboard" && (
                                    <>
                                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                                            <div className="card-body p-4 p-lg-5 bg-success text-white position-relative">
                                                <div className="row align-items-center g-4 position-relative" style={{ zIndex: 2 }}>
                                                    <div className="col-lg-8">
                                                        <span className="badge bg-white text-success rounded-pill px-3 py-2 mb-3 fw-bold">
                                                            <FiActivity className="me-2" />
                                                            PLATFORM OVERVIEW
                                                        </span>
                                                        <h2 className="display-6 fw-bold mb-3">Welcome to your command center.</h2>
                                                        <p className="mb-0 text-white" style={{ maxWidth: 560, opacity: 0.9 }}>
                                                            Monitor your platform activity, review customer orders in real-time, and manage service accounts smoothly.
                                                        </p>
                                                    </div>
                                                    <div className="col-lg-4 d-none d-lg-flex justify-content-end">
                                                        <div
                                                            className="rounded-circle d-flex align-items-center justify-content-center border border-white border-opacity-25"
                                                            style={{ width: 140, height: 140, background: "rgba(255,255,255,0.12)" }}
                                                        >
                                                            <FiTruck size={64} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <SectionHeading
                                            eyebrow="At a glance"
                                            title="Platform statistics"
                                            description="Real-time performance metrics across your delivery ecosystem."
                                        />

                                        <div className="row g-3 g-xl-4 mb-4">
                                            <StatCard title="Total users" value={stats.totalUsers} description="Registered active accounts" icon={<FiUsers />} color="success" />
                                            <StatCard title="Restaurants" value={stats.totalRestaurants} description="Partnered dining locations" icon={<FiShoppingBag />} color="primary" />
                                            <StatCard title="Food items" value={stats.totalFoods} description="Active menu listings" icon={<FiCoffee />} color="warning" />
                                            <StatCard title="Total Orders" value={stats.totalOrders} description="Cumulative platform orders" icon={<FiTruck />} color="info" />
                                        </div>

                                        <div className="row g-3 g-xl-4 mb-4">
                                            <div className="col-12 col-xl-7">
                                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                                    <div className="card-body p-4 p-xl-5">
                                                        <div className="d-flex justify-content-between align-items-start gap-3 mb-4">
                                                            <div>
                                                                <h3 className="h5 fw-bold mb-1">Order Fulfillment</h3>
                                                                <p className="text-secondary small mb-0">Current delivery queue status</p>
                                                            </div>
                                                            <div className="bg-success-subtle text-success rounded-3 p-3">
                                                                <FiShoppingBag size={21} />
                                                            </div>
                                                        </div>

                                                        <div className="row g-3 mb-4">
                                                            <div className="col-6">
                                                                <div className="bg-light rounded-4 p-3 p-md-4 h-100">
                                                                    <div className="d-flex align-items-center gap-2 text-warning fw-semibold small mb-2">
                                                                        <FiClock /> Pending
                                                                    </div>
                                                                    <div className="h2 fw-bold mb-1">{formatNumber(stats.pendingOrders)}</div>
                                                                    <span className="small text-muted">Awaiting confirmation</span>
                                                                </div>
                                                            </div>
                                                            <div className="col-6">
                                                                <div className="bg-success-subtle rounded-4 p-3 p-md-4 h-100">
                                                                    <div className="d-flex align-items-center gap-2 text-success fw-semibold small mb-2">
                                                                        <FiCheckCircle /> Success / Delivered
                                                                    </div>
                                                                    <div className="h2 fw-bold text-success mb-1">{formatNumber(stats.deliveredOrders)}</div>
                                                                    <span className="small text-success">Completed orders</span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="mb-3">
                                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                                <span className="small fw-semibold text-secondary">Pending orders ratio</span>
                                                                <span className="small text-secondary">{pendingPercentage}%</span>
                                                            </div>
                                                            <div className="progress rounded-pill" style={{ height: 8 }}>
                                                                <div className="progress-bar bg-warning" style={{ width: `${pendingPercentage}%` }} />
                                                            </div>
                                                        </div>

                                                        <div>
                                                            <div className="d-flex justify-content-between align-items-center mb-1">
                                                                <span className="small fw-semibold text-secondary">Delivered orders ratio</span>
                                                                <span className="small text-secondary">{deliveredPercentage}%</span>
                                                            </div>
                                                            <div className="progress rounded-pill" style={{ height: 8 }}>
                                                                <div className="progress-bar bg-success" style={{ width: `${deliveredPercentage}%` }} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="col-12 col-xl-5">
                                                <div className="card border-0 shadow-sm rounded-4 h-100">
                                                    <div className="card-body p-4 p-xl-5">
                                                        <h3 className="h5 fw-bold mb-1">User Status Summary</h3>
                                                        <p className="text-secondary small mb-4">Account access distribution</p>

                                                        <div className="d-flex align-items-center gap-3 mb-3 p-3 bg-light rounded-4">
                                                            <div className="bg-success-subtle text-success rounded-3 p-3">
                                                                <FiUsers size={21} />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                <div className="fw-semibold">Active Accounts</div>
                                                                <div className="small text-muted">Fully enabled users</div>
                                                            </div>
                                                            <div className="h4 fw-bold mb-0 text-success">{formatNumber(activeUsers)}</div>
                                                        </div>

                                                        <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-4">
                                                            <div className="bg-danger-subtle text-danger rounded-3 p-3">
                                                                <FiToggleLeft size={21} />
                                                            </div>
                                                            <div className="flex-grow-1">
                                                                <div className="fw-semibold">Disabled Accounts</div>
                                                                <div className="small text-muted">Restricted access</div>
                                                            </div>
                                                            <div className="h4 fw-bold mb-0 text-danger">{formatNumber(disabledUsers)}</div>
                                                        </div>

                                                        <button
                                                            type="button"
                                                            className="btn btn-outline-success w-100 rounded-3 py-2 fw-semibold"
                                                            onClick={() => handleTabChange("users")}
                                                        >
                                                            Manage user accounts <FiArrowRight className="ms-2" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <SectionHeading
                                            eyebrow="Quick tools"
                                            title="Quick actions & Modals"
                                            description="Open modals instantly to create resources or manage incoming orders."
                                        />

                                        <div className="row g-3">
                                            <div className="col-12 col-md-3">
                                                <button
                                                    type="button"
                                                    className="card border-0 shadow-sm rounded-4 w-100 h-100 text-start bg-white p-3 hover-shadow"
                                                    onClick={() => handleTabChange("orders")}
                                                >
                                                    <div className="card-body">
                                                        <div className="bg-warning-subtle text-warning-emphasis rounded-3 p-3 d-inline-flex mb-3 fs-5">
                                                            <FiTruck />
                                                        </div>
                                                        <h3 className="h6 fw-bold mb-1">Manage Orders</h3>
                                                        <p className="small text-muted mb-0">Accept pending customer orders.</p>
                                                    </div>
                                                </button>
                                            </div>

                                            <div className="col-12 col-md-3">
                                                <button
                                                    type="button"
                                                    className="card border-0 shadow-sm rounded-4 w-100 h-100 text-start bg-white p-3 hover-shadow"
                                                    onClick={() => setShowRestaurantModal(true)}
                                                >
                                                    <div className="card-body">
                                                        <div className="bg-primary-subtle text-primary rounded-3 p-3 d-inline-flex mb-3 fs-5">
                                                            <FiShoppingBag />
                                                        </div>
                                                        <h3 className="h6 fw-bold mb-1">Add Restaurant</h3>
                                                        <p className="small text-muted mb-0">Register partner restaurants.</p>
                                                    </div>
                                                </button>
                                            </div>

                                            <div className="col-12 col-md-3">
                                                <button
                                                    type="button"
                                                    className="card border-0 shadow-sm rounded-4 w-100 h-100 text-start bg-white p-3 hover-shadow"
                                                    onClick={() => setShowFoodModal(true)}
                                                >
                                                    <div className="card-body">
                                                        <div className="bg-success-subtle text-success rounded-3 p-3 d-inline-flex mb-3 fs-5">
                                                            <FiCoffee />
                                                        </div>
                                                        <h3 className="h6 fw-bold mb-1">Add Food Item</h3>
                                                        <p className="small text-muted mb-0">Create new menu item listings.</p>
                                                    </div>
                                                </button>
                                            </div>

                                            <div className="col-12 col-md-3">
                                                <button
                                                    type="button"
                                                    className="card border-0 shadow-sm rounded-4 w-100 h-100 text-start bg-white p-3 hover-shadow"
                                                    onClick={() => setShowCategoryModal(true)}
                                                >
                                                    <div className="card-body">
                                                        <div className="bg-info-subtle text-info-emphasis rounded-3 p-3 d-inline-flex mb-3 fs-5">
                                                            <FiTag />
                                                        </div>
                                                        <h3 className="h6 fw-bold mb-1">Create Category</h3>
                                                        <p className="small text-muted mb-0">Organize menu classification.</p>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Orders Management Tab */}
                                {activeTab === "orders" && (
                                    <>
                                        <SectionHeading
                                            eyebrow="Order fulfillment"
                                            title="Customer orders"
                                            description="Review pending orders, accept them, and instantly update order status to success for customers."
                                            action={
                                                <div className="d-flex gap-2 flex-wrap">
                                                    <span className="badge bg-warning-subtle text-warning-emphasis rounded-pill px-3 py-2">
                                                        {pendingOrdersCount} pending
                                                    </span>
                                                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                                                        {successOrdersCount} success
                                                    </span>
                                                </div>
                                            }
                                        />

                                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                                            <div className="card-body p-3 p-md-4 border-bottom bg-white">
                                                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                                                    <div>
                                                        <h3 className="h5 fw-bold mb-1">Order Queue</h3>
                                                        <p className="small text-muted mb-0">{filteredOrders.length} matching orders</p>
                                                    </div>
                                                    <div className="input-group" style={{ maxWidth: 380 }}>
                                                        <span className="input-group-text bg-white border-end-0">
                                                            <FiSearch className="text-secondary" />
                                                        </span>
                                                        <input
                                                            type="search"
                                                            className="form-control border-start-0 ps-0 shadow-none"
                                                            placeholder="Search order ID, address..."
                                                            value={orderSearchTerm}
                                                            onChange={(event) => setOrderSearchTerm(event.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle mb-0">
                                                    <thead className="table-light">
                                                    <tr>
                                                        <th className="px-4 py-3">Order ID</th>
                                                        <th className="py-3">Delivery Details</th>
                                                        <th className="py-3">Total Amount</th>
                                                        <th className="py-3">Status</th>
                                                        <th className="text-end px-4 py-3">Action</th>
                                                    </tr>
                                                    </thead>
                                                    <tbody>
                                                    {filteredOrders.map((order) => {
                                                        const rawStatus = String(order.orderStatus || "PENDING").toUpperCase();
                                                        const isPending = rawStatus === "PENDING";
                                                        const isSuccess = ["SUCCESS", "DELIVERED", "ACCEPTED", "COMPLETED"].includes(rawStatus);

                                                        return (
                                                            <tr key={order.orderId}>
                                                                <td className="px-4 py-3 fw-semibold">
                                                                    #{String(order.orderId).slice(0, 8)}...
                                                                </td>
                                                                <td className="py-3">
                                                                    <div className="fw-semibold text-dark">
                                                                        {order.deliveryAddress || "Standard Delivery"}
                                                                    </div>
                                                                    <div className="small text-muted">
                                                                        {order.orderDate ? new Date(order.orderDate).toLocaleString() : "Recent order"}
                                                                    </div>
                                                                </td>
                                                                <td className="py-3 fw-bold text-success">
                                                                    {order.totalAmount != null ? `${formatNumber(order.totalAmount)} MMK` : "—"}
                                                                </td>
                                                                <td className="py-3">
                                                                        <span
                                                                            className={`badge rounded-pill px-3 py-2 ${
                                                                                isSuccess
                                                                                    ? "bg-success-subtle text-success"
                                                                                    : isPending
                                                                                        ? "bg-warning-subtle text-warning-emphasis"
                                                                                        : "bg-secondary-subtle text-secondary"
                                                                            }`}
                                                                        >
                                                                            {rawStatus}
                                                                        </span>
                                                                </td>
                                                                <td className="text-end px-4 py-3">
                                                                    {isPending ? (
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-sm btn-success rounded-3 fw-semibold px-3 shadow-sm"
                                                                            disabled={updatingOrderId === order.orderId}
                                                                            onClick={() => void handleAcceptOrder(order.orderId)}
                                                                        >
                                                                            {updatingOrderId === order.orderId ? (
                                                                                <>
                                                                                    <span className="spinner-border spinner-border-sm me-1" role="status" />
                                                                                    Accepting...
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <FiCheckCircle className="me-1" /> Accept Order
                                                                                </>
                                                                            )}
                                                                        </button>
                                                                    ) : (
                                                                        <span className="text-success small fw-semibold d-inline-flex align-items-center gap-1">
                                                                                <FiCheckCircle /> Success / Completed
                                                                            </span>
                                                                    )}
                                                                </td>
                                                            </tr>
                                                        );
                                                    })}

                                                    {filteredOrders.length === 0 && (
                                                        <tr>
                                                            <td colSpan={5} className="text-center py-5">
                                                                <FiTruck size={36} className="text-muted mb-2" />
                                                                <div className="fw-semibold">No orders found</div>
                                                                <p className="small text-muted mb-0">Customer orders will show up here once placed.</p>
                                                            </td>
                                                        </tr>
                                                    )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Users Tab */}
                                {activeTab === "users" && (
                                    <>
                                        <SectionHeading
                                            eyebrow="Account management"
                                            title="Manage users"
                                            description="Search user accounts and control whether they can access the platform."
                                            action={
                                                <div className="d-flex gap-2 flex-wrap">
                                                    <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">{activeUsers} active</span>
                                                    <span className="badge bg-danger-subtle text-danger rounded-pill px-3 py-2">{disabledUsers} disabled</span>
                                                </div>
                                            }
                                        />

                                        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
                                            <div className="card-body p-3 p-md-4 border-bottom bg-white">
                                                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                                                    <div>
                                                        <h3 className="h5 fw-bold mb-1">User Directory</h3>
                                                        <p className="small text-muted mb-0">{filteredUsers.length} matching accounts</p>
                                                    </div>
                                                    <div className="input-group" style={{ maxWidth: 380 }}>
                                                        <span className="input-group-text bg-white border-end-0">
                                                            <FiSearch className="text-secondary" />
                                                        </span>
                                                        <input
                                                            type="search"
                                                            className="form-control border-start-0 ps-0 shadow-none"
                                                            placeholder="Search name, email..."
                                                            value={searchTerm}
                                                            onChange={(event) => setSearchTerm(event.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="table-responsive">
                                                <table className="table table-hover align-middle mb-0">
                                                    <thead className="table-light">
                                                    <tr>
                                                        <th className="px-4 py-3">User</th>
                                                        <th className="py-3">Contact</th>
                                                        <th className="py-3">Role</th>
                                                        <th className="py-3">Status</th>
                                                        <th className="text-end px-4 py-3">Action</th>
                                                    </tr>
                                                    </thead>
                                                    <tbody>
                                                    {filteredUsers.map((user) => (
                                                        <tr key={user.id}>
                                                            <td className="px-4 py-3">
                                                                <div className="d-flex align-items-center gap-3">
                                                                    <div
                                                                        className="rounded-circle bg-success-subtle text-success fw-bold d-flex align-items-center justify-content-center"
                                                                        style={{ width: 42, height: 42, flexShrink: 0 }}
                                                                    >
                                                                        {user.username?.charAt(0).toUpperCase() ?? "U"}
                                                                    </div>
                                                                    <div>
                                                                        <div className="fw-semibold text-dark">{user.username}</div>
                                                                        <div className="small text-muted">ID: {user.id}</div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="py-3">
                                                                <div className="text-dark small">{user.email}</div>
                                                                <div className="text-muted small">{user.phoneNumber || "No phone provided"}</div>
                                                            </td>
                                                            <td className="py-3">
                                                                <div className="d-flex flex-wrap gap-1">
                                                                    {user.roles?.length ? (
                                                                        user.roles.map((role) => (
                                                                            <span key={role} className="badge bg-light text-dark border">
                                                                                    {role.replace("ROLE_", "")}
                                                                                </span>
                                                                        ))
                                                                    ) : (
                                                                        <span className="text-muted small">No role</span>
                                                                    )}
                                                                </div>
                                                            </td>
                                                            <td className="py-3">
                                                                    <span className={`badge rounded-pill px-3 py-2 ${user.enabled ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`}>
                                                                        {user.enabled ? "Active" : "Disabled"}
                                                                    </span>
                                                            </td>
                                                            <td className="text-end px-4 py-3">
                                                                <button
                                                                    type="button"
                                                                    className={`btn btn-sm rounded-3 fw-semibold ${user.enabled ? "btn-outline-danger" : "btn-outline-success"}`}
                                                                    disabled={updatingUserId === user.id}
                                                                    onClick={() => void handleToggleUser(user)}
                                                                >
                                                                    {updatingUserId === user.id ? (
                                                                        <span className="spinner-border spinner-border-sm me-1" role="status" />
                                                                    ) : user.enabled ? (
                                                                        <FiToggleRight className="me-1" />
                                                                    ) : (
                                                                        <FiToggleLeft className="me-1" />
                                                                    )}
                                                                    {user.enabled ? "Disable" : "Enable"}
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </>
                                )}

                                {/* Restaurants Tab */}
                                {activeTab === "restaurants" && (
                                    <>
                                        <SectionHeading
                                            eyebrow="Restaurant management"
                                            title="Restaurants overview"
                                            description="Register restaurants and assign owner accounts easily with modals."
                                            action={
                                                <button
                                                    type="button"
                                                    className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                                                    onClick={() => setShowRestaurantModal(true)}
                                                >
                                                    <FiPlus /> Add Restaurant
                                                </button>
                                            }
                                        />

                                        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                                            <FiShoppingBag size={48} className="text-success mb-3 mx-auto" />
                                            <h4 className="fw-bold">Partner Restaurants</h4>
                                            <p className="text-muted mb-4">You have registered **{stats.totalRestaurants}** restaurants on the platform.</p>
                                            <button
                                                type="button"
                                                className="btn btn-outline-success rounded-pill px-4 py-2 fw-semibold mx-auto"
                                                onClick={() => setShowRestaurantModal(true)}
                                            >
                                                <FiPlus className="me-2" /> Register New Restaurant
                                            </button>
                                        </div>
                                    </>
                                )}

                                {/* Food Items Tab */}
                                {activeTab === "foods" && (
                                    <>
                                        <SectionHeading
                                            eyebrow="Menu management"
                                            title="Food listings overview"
                                            description="Create menu items and map them to restaurants and categories."
                                            action={
                                                <button
                                                    type="button"
                                                    className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                                                    onClick={() => setShowFoodModal(true)}
                                                >
                                                    <FiPlus /> Add Food Item
                                                </button>
                                            }
                                        />

                                        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                                            <FiCoffee size={48} className="text-success mb-3 mx-auto" />
                                            <h4 className="fw-bold">Platform Menu Items</h4>
                                            <p className="text-muted mb-4">You have published **{stats.totalFoods}** food items across all restaurants.</p>
                                            <button
                                                type="button"
                                                className="btn btn-outline-success rounded-pill px-4 py-2 fw-semibold mx-auto"
                                                onClick={() => setShowFoodModal(true)}
                                            >
                                                <FiPlus className="me-2" /> Create Food Item
                                            </button>
                                        </div>
                                    </>
                                )}

                                {/* Categories Tab */}
                                {activeTab === "categories" && (
                                    <>
                                        <SectionHeading
                                            eyebrow="Menu organization"
                                            title="Food Categories"
                                            description="Organize your menu classifications with custom categories."
                                            action={
                                                <button
                                                    type="button"
                                                    className="btn btn-success rounded-pill px-4 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                                                    onClick={() => setShowCategoryModal(true)}
                                                >
                                                    <FiPlus /> Create Category
                                                </button>
                                            }
                                        />

                                        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
                                            <FiTag size={48} className="text-success mb-3 mx-auto" />
                                            <h4 className="fw-bold">Menu Categories</h4>
                                            <p className="text-muted mb-4">Build clean category sections for user browsing.</p>
                                            <button
                                                type="button"
                                                className="btn btn-outline-success rounded-pill px-4 py-2 fw-semibold mx-auto"
                                                onClick={() => setShowCategoryModal(true)}
                                            >
                                                <FiPlus className="me-2" /> Create New Category
                                            </button>
                                        </div>
                                    </>
                                )}
                            </>
                        )}

                        {/* Footer */}
                        <footer className="border-top mt-5 pt-4 pb-2">
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
                                <p className="small text-secondary mb-0">
                                    © {new Date().getFullYear()} GRABPANDA. Admin workspace.
                                </p>
                                <div className="small text-secondary d-flex align-items-center gap-2">
                                    <FiShield className="text-success" /> Secure Administration
                                </div>
                            </div>
                        </footer>
                    </div>
                </main>
            </div>

            {/* --- MODALS SECTION --- */}

            {/* 1. Category Modal */}
            {showCategoryModal && (
                <div className="modal show fade d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 rounded-4 shadow-lg p-3">
                            <div className="modal-header border-0 pb-0">
                                <h5 className="modal-title fw-bold">Create Food Category</h5>
                                <button type="button" className="btn-close shadow-none" onClick={() => setShowCategoryModal(false)} />
                            </div>
                            <form onSubmit={handleCreateCategory}>
                                <div className="modal-body py-4">
                                    <label htmlFor="modalCategoryName" className="form-label fw-semibold">Category Name</label>
                                    <input
                                        id="modalCategoryName"
                                        className="form-control form-control-lg rounded-3"
                                        placeholder="e.g. Myanmar Traditional, Pizza, Drinks"
                                        value={categoryName}
                                        onChange={(e) => setCategoryName(e.target.value)}
                                        required
                                        maxLength={100}
                                    />
                                </div>
                                <div className="modal-footer border-0 pt-0">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowCategoryModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-success rounded-pill px-4 fw-semibold" disabled={submitting}>
                                        {submitting ? "Creating..." : "Save Category"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* 2. Restaurant Modal */}
            {showRestaurantModal && (
                <div className="modal show fade d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content border-0 rounded-4 shadow-lg p-3">
                            <div className="modal-header border-0 pb-0">
                                <h5 className="modal-title fw-bold">Register New Restaurant</h5>
                                <button type="button" className="btn-close shadow-none" onClick={() => setShowRestaurantModal(false)} />
                            </div>
                            <form onSubmit={handleCreateRestaurant}>
                                <div className="modal-body py-3">
                                    <div className="mb-3">
                                        <label htmlFor="modalRestName" className="form-label fw-semibold">Restaurant Name</label>
                                        <input
                                            id="modalRestName"
                                            className="form-control rounded-3"
                                            placeholder="e.g. Yangon Spice House"
                                            value={restaurantRequest.restaurantName}
                                            onChange={(e) => setRestaurantRequest({ ...restaurantRequest, restaurantName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="modalRestAddress" className="form-label fw-semibold">Address</label>
                                        <textarea
                                            id="modalRestAddress"
                                            className="form-control rounded-3"
                                            rows={2}
                                            placeholder="Full physical address"
                                            value={restaurantRequest.address}
                                            onChange={(e) => setRestaurantRequest({ ...restaurantRequest, address: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="modalRestPhone" className="form-label fw-semibold">Phone Number</label>
                                        <input
                                            id="modalRestPhone"
                                            className="form-control rounded-3"
                                            placeholder="Contact phone"
                                            value={restaurantRequest.phoneNumber}
                                            onChange={(e) => setRestaurantRequest({ ...restaurantRequest, phoneNumber: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="modalRestOwner" className="form-label fw-semibold">Owner User ID</label>
                                        <input
                                            id="modalRestOwner"
                                            className="form-control rounded-3"
                                            placeholder="Existing user ID for ownership"
                                            value={restaurantRequest.ownerId}
                                            onChange={(e) => setRestaurantRequest({ ...restaurantRequest, ownerId: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="modal-footer border-0 pt-0">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowRestaurantModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-success rounded-pill px-4 fw-semibold" disabled={submitting}>
                                        {submitting ? "Saving..." : "Create Restaurant"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Food Item Modal */}
            {showFoodModal && (
                <div className="modal show fade d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered modal-lg">
                        <div className="modal-content border-0 rounded-4 shadow-lg p-3">
                            <div className="modal-header border-0 pb-0">
                                <h5 className="modal-title fw-bold">Create Food Menu Item</h5>
                                <button type="button" className="btn-close shadow-none" onClick={() => setShowFoodModal(false)} />
                            </div>
                            <form onSubmit={handleCreateFood}>
                                <div className="modal-body py-3">
                                    <div className="mb-3">
                                        <label htmlFor="modalFoodName" className="form-label fw-semibold">Food Name</label>
                                        <input
                                            id="modalFoodName"
                                            className="form-control rounded-3"
                                            placeholder="e.g. Chicken Biryani"
                                            value={foodRequest.foodName}
                                            onChange={(e) => setFoodRequest({ ...foodRequest, foodName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="modalFoodPrice" className="form-label fw-semibold">Price (MMK)</label>
                                        <input
                                            id="modalFoodPrice"
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            className="form-control rounded-3"
                                            placeholder="0.00"
                                            value={foodRequest.price}
                                            onChange={(e) => setFoodRequest({ ...foodRequest, price: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="modalFoodDesc" className="form-label fw-semibold">Description</label>
                                        <textarea
                                            id="modalFoodDesc"
                                            className="form-control rounded-3"
                                            rows={2}
                                            placeholder="Short description of ingredients"
                                            value={foodRequest.description}
                                            onChange={(e) => setFoodRequest({ ...foodRequest, description: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label htmlFor="modalFoodRestId" className="form-label fw-semibold">Restaurant ID</label>
                                            <input
                                                id="modalFoodRestId"
                                                className="form-control rounded-3"
                                                placeholder="Existing restaurant ID"
                                                value={foodRequest.restaurantId}
                                                onChange={(e) => setFoodRequest({ ...foodRequest, restaurantId: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6">
                                            <label htmlFor="modalFoodCatId" className="form-label fw-semibold">Category ID</label>
                                            <input
                                                id="modalFoodCatId"
                                                className="form-control rounded-3"
                                                placeholder="Existing category ID"
                                                value={foodRequest.categoryId}
                                                onChange={(e) => setFoodRequest({ ...foodRequest, categoryId: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer border-0 pt-0">
                                    <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => setShowFoodModal(false)}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-success rounded-pill px-4 fw-semibold" disabled={submitting}>
                                        {submitting ? "Saving..." : "Create Food Item"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}