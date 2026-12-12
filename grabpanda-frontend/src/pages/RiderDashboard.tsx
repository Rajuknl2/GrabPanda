import { useEffect, useState } from "react";
import api from "../api/axios";
import { FiTruck, FiCheckCircle } from "react-icons/fi";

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
    orderItems: OrderItemResponse[];
}

export default function RiderDashboard() {
    const [orders, setOrders] = useState<OrderResponse[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await api.get("/rider/orders/available");
            setOrders(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || "Failed to load delivery tasks.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleUpdateStatus = async (orderId: string, newStatus: string) => {
        try {
            setUpdatingId(orderId);
            await api.put(`/rider/orders/${orderId}/status`, { status: newStatus });
            await fetchOrders();
        } catch (err: any) {
            alert(err.response?.data?.message || "Failed to update delivery status.");
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold mb-0">Delivery Rider Dashboard</h2>
                <button className="btn btn-outline-secondary btn-sm rounded-pill px-3" onClick={fetchOrders}>
                    Refresh Deliveries
                </button>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <div className="spinner-border text-success" role="status" />
                </div>
            ) : error ? (
                <div className="alert alert-danger rounded-3">{error}</div>
            ) : orders.length === 0 ? (
                <div className="text-center py-5 bg-light rounded-4 shadow-sm">
                    <div className="fs-1 mb-2">🛵</div>
                    <h5 className="fw-bold">No deliveries ready for pickup</h5>
                    <p className="text-muted mb-0">Orders marked ready by restaurants will appear here.</p>
                </div>
            ) : (
                <div className="row g-4">
                    {orders.map((order) => (
                        <div className="col-12" key={order.id}>
                            <div className="card border-0 shadow-sm rounded-4 p-4">
                                <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                                    <div>
                                        <small className="text-muted text-uppercase fw-bold">Order ID</small>
                                        <h6 className="mb-0 font-monospace text-secondary">{order.id}</h6>
                                    </div>
                                    <span className="badge bg-info text-dark px-3 py-2 rounded-pill fw-bold">
                                        {order.orderStatus}
                                    </span>
                                </div>

                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-1">Delivery Address</small>
                                    <p className="mb-0 text-dark fw-semibold">{order.deliveryAddress}</p>
                                </div>

                                <div className="mb-3">
                                    <small className="text-muted text-uppercase fw-bold d-block mb-2">Items to Deliver</small>
                                    <ul className="list-group list-group-flush rounded-3 overflow-hidden border">
                                        {order.orderItems?.map((item, idx) => (
                                            <li key={idx} className="list-group-item d-flex justify-content-between bg-light">
                                                <span><strong>{item.foodName}</strong> x {item.quantity}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="d-flex justify-content-end gap-2 pt-3 border-top">
                                    <button
                                        className="btn btn-sm btn-primary rounded-pill px-4 fw-semibold"
                                        disabled={updatingId === order.id}
                                        onClick={() => handleUpdateStatus(order.id, "OUT_FOR_DELIVERY")}
                                    >
                                        <FiTruck className="me-1" /> Out for Delivery
                                    </button>
                                    <button
                                        className="btn btn-sm btn-success rounded-pill px-4 fw-semibold"
                                        disabled={updatingId === order.id}
                                        onClick={() => handleUpdateStatus(order.id, "DELIVERED")}
                                    >
                                        <FiCheckCircle className="me-1" /> Mark as Delivered
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}