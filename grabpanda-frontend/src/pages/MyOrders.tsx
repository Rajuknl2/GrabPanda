import { useEffect, useState } from "react";
import api from "../api/axios";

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

export default function MyOrders() {
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get("/customer/orders");
            setOrders(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to load your orders.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    // Helper badge color for order statuses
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
            <h2 className="fw-bold mb-4">My Order History</h2>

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
                    <div className="fs-1 mb-2">📦</div>
                    <h5 className="fw-bold">No orders found</h5>
                    <p className="text-muted mb-0">You haven't placed any orders yet. Explore our menus and treat yourself!</p>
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
                                    <small className="text-muted text-uppercase fw-bold d-block mb-2">Ordered Items</small>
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

                                <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                                    <span className="text-muted small">Delivery Fee included</span>
                                    <div className="text-end">
                                        <span className="text-muted me-2">Total Amount:</span>
                                        <span className="fs-5 fw-bold text-success">${order.totalAmount?.toFixed(2)}</span>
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