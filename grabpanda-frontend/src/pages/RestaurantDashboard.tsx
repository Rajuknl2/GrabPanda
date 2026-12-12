import { useEffect, useState } from "react";
import api from "../api/axios";
import { FiClock, FiCheckCircle, FiTruck, FiXCircle } from "react-icons/fi";

interface OrderItemResponse {
    id: string;
    foodName: string;
    price: number;
    quantity: number;
}

interface OrderResponse {
    id: string;
    orderStatus: string;
    deliveryAddress: string;
    paymentMethod: string;
    totalAmount: number;
    deliveryFee: number;
    createdAt?: string;
    orderItems: OrderItemResponse[];
}

export default function RestaurantDashboard() {
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const fetchRestaurantOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get("/restaurant/orders");
            setOrders(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to load restaurant orders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurantOrders();
    }, []);

    const handleUpdateStatus = async (orderId: string, newStatus: string) => {
        try {
            setUpdatingId(orderId);
            await api.put(`/restaurant/orders/${orderId}/status`, {
                status: newStatus
            });
            // Refresh orders list after successful update
            await fetchRestaurantOrders();
        } catch (err: any) {
            alert(err.response?.data?.message || "Failed to update order status.");
        } finally {
            setUpdatingId(null);
        }
    };

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case "PENDING":
                return "bg-warning text-dark";
            case "PREPARING":
                return "bg-info text-dark";
            case "OUT_FOR_DELIVERY":
                return "bg-primary text-white";
            case "DELIVERED":
                return "bg-success text-white";
            case "CANCELLED":
                return "bg-danger text-white";
            default:
                return "bg-secondary text-white";
        }
    };

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Restaurant Kitchen Dashboard</h2>
                <button
                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                    onClick={fetchRestaurantOrders}
                >
                    Refresh Orders
                </button>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-success" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            ) : error ? (
                <div className="alert alert-danger rounded-3" role="alert">
                    {error}
                </div>
            ) : orders.length === 0 ? (
                <div className="text-center py-5 bg-light rounded-4 shadow-sm">
                    <div className="fs-1 mb-2">🧑‍🍳</div>
                    <h5 className="fw-bold">No incoming orders</h5>
                    <p className="text-muted mb-0">New customer orders will appear here in real-time.</p>
                </div>
            ) : (
                <div className="row g-4">
                    {orders.map((order) => (
                        <div className="col-12" key={order.id}>
                            <div className="card border-0 shadow-sm rounded-4 p-4">
                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3 pb-3 border-bottom">
                                    <div>
                                        <small className="text-muted text-uppercase fw-bold">Order ID</small>
                                        <h6 className="mb-0 font-monospace text-secondary">{order.id}</h6>
                                    </div>
                                    <div>
                                        <span className={`badge px-3 py-2 rounded-pill fw-bold ${getStatusBadgeClass(order.orderStatus)}`}>
                                            {order.orderStatus}
                                        </span>
                                    </div>
                                </div>

                                <div className="row g-3 mb-3">
                                    <div className="col-md-6">
                                        <small className="text-muted text-uppercase fw-bold d-block mb-1">Delivery Address</small>
                                        <p className="mb-0 text-dark">{order.deliveryAddress || "N/A"}</p>
                                    </div>
                                    <div className="col-md-6">
                                        <small className="text-muted text-uppercase fw-bold d-block mb-1">Payment Method</small>
                                        <p className="mb-0 text-dark">{order.paymentMethod || "CASH_ON_DELIVERY"}</p>
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-2">Items to Prepare</small>
                                    <ul className="list-group list-group-flush rounded-3 overflow-hidden border">
                                        {order.orderItems?.map((item, idx) => (
                                            <li key={idx} className="list-group-item d-flex justify-content-between align-items-center bg-light">
                                                <span>
                                                    <strong>{item.foodName}</strong> x {item.quantity}
                                                </span>
                                                <span className="text-muted">${(item.price * item.quantity).toFixed(2)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 pt-3 border-top">
                                    <div>
                                        <span className="text-muted me-2">Total Payout:</span>
                                        <span className="fs-5 fw-bold text-success">${order.totalAmount?.toFixed(2)}</span>
                                    </div>

                                    {/* Action Buttons to Update Status */}
                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                        <span className="text-muted small me-1">Update Status:</span>

                                        <button
                                            className="btn btn-sm btn-outline-info rounded-pill px-3 fw-semibold"
                                            disabled={updatingId === order.id || order.orderStatus === "PREPARING"}
                                            onClick={() => handleUpdateStatus(order.id, "PREPARING")}
                                        >
                                            <FiClock className="me-1" /> Preparing
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-primary rounded-pill px-3 fw-semibold"
                                            disabled={updatingId === order.id || order.orderStatus === "OUT_FOR_DELIVERY"}
                                            onClick={() => handleUpdateStatus(order.id, "OUT_FOR_DELIVERY")}
                                        >
                                            <FiTruck className="me-1" /> Out for Delivery
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-success rounded-pill px-3 fw-semibold"
                                            disabled={updatingId === order.id || order.orderStatus === "DELIVERED"}
                                            onClick={() => handleUpdateStatus(order.id, "DELIVERED")}
                                        >
                                            <FiCheckCircle className="me-1" /> Delivered
                                        </button>

                                        <button
                                            className="btn btn-sm btn-outline-danger rounded-pill px-3 fw-semibold"
                                            disabled={updatingId === order.id || order.orderStatus === "CANCELLED"}
                                            onClick={() => handleUpdateStatus(order.id, "CANCELLED")}
                                        >
                                            <FiXCircle className="me-1" /> Cancel
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}