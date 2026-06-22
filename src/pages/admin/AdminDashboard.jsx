import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, RefreshCw, Package, Clock, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getAllOrders, updateOrderStatus, ORDER_STATUS } from "../../lib/orders";
import { BUSINESS } from "../../data/business";

const STATUS_LABELS = {
  awaiting_payment: "Awaiting payment",
  whatsapp_pending: "WhatsApp — pending",
  paid: "Paid",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const STATUS_FILTERS = ["All", "awaiting_payment", "whatsapp_pending", "paid", "delivered"];

export default function AdminDashboard() {
  const { user, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/admin/login");
    }
  }, [user, authLoading, navigate]);

  async function loadOrders() {
    setLoading(true);
    try {
      const data = await getAllOrders();
      setOrders(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user) loadOrders();
  }, [user]);

  async function handleMarkPaid(orderId) {
    await updateOrderStatus(orderId, ORDER_STATUS.PAID);
    // NOTE: Hook this up to an email-sending Cloud Function (see project notes)
    // so the customer's confirmation email fires automatically on this status change.
    loadOrders();
  }

  async function handleMarkDelivered(orderId) {
    await updateOrderStatus(orderId, ORDER_STATUS.DELIVERED);
    loadOrders();
  }

  async function handleLogout() {
    await logout();
    navigate("/admin/login");
  }

  const filteredOrders =
    filter === "All" ? orders : orders.filter((o) => o.status === filter);

  const stats = {
    awaiting: orders.filter((o) => o.status === "awaiting_payment" || o.status === "whatsapp_pending").length,
    paid: orders.filter((o) => o.status === "paid").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
  };

  if (authLoading || !user) return null;

  return (
    <div className="container admin-dashboard">
      <header className="admin-dashboard__header">
        <div>
          <h1>Orders</h1>
          <p>Seoul Treats NG dashboard</p>
        </div>
        <div className="admin-dashboard__header-actions">
          <button className="btn btn-outline" onClick={loadOrders}>
            <RefreshCw size={16} /> Refresh
          </button>
          <button className="btn btn-secondary" onClick={handleLogout}>
            <LogOut size={16} /> Log out
          </button>
        </div>
      </header>

      <div className="admin-stats">
        <div className="admin-stat card">
          <Clock size={20} />
          <span className="admin-stat__num">{stats.awaiting}</span>
          <span>Awaiting</span>
        </div>
        <div className="admin-stat card">
          <Package size={20} />
          <span className="admin-stat__num">{stats.paid}</span>
          <span>Paid — preparing</span>
        </div>
        <div className="admin-stat card">
          <CheckCircle2 size={20} />
          <span className="admin-stat__num">{stats.delivered}</span>
          <span>Delivered</span>
        </div>
      </div>

      <div className="admin-filter">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            className={`category-filter__btn ${filter === f ? "is-active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f === "All" ? "All" : STATUS_LABELS[f]}
          </button>
        ))}
      </div>

      {loading ? (
        <p>Loading orders...</p>
      ) : filteredOrders.length === 0 ? (
        <p>No orders here yet.</p>
      ) : (
        <div className="admin-orders-table-wrap">
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>Tracking ID</th>
                <th>Customer</th>
                <th>Delivery point</th>
                <th>Items</th>
                <th>Total</th>
                <th>Channel</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td className="admin-orders-table__mono">{order.trackingId}</td>
                  <td>
                    <div>{order.customer?.name}</div>
                    <div className="admin-orders-table__sub">{order.customer?.phone}</div>
                  </td>
                  <td>{order.deliveryPoint}</td>
                  <td>
                    {order.items?.map((i) => `${i.qty}x ${i.name}`).join(", ")}
                  </td>
                  <td>
                    {BUSINESS.currency}
                    {order.total?.toLocaleString()}
                  </td>
                  <td>{order.channel}</td>
                  <td>
                    <span className={`status-pill status-pill--${order.status}`}>
                      {STATUS_LABELS[order.status]}
                    </span>
                  </td>
                  <td className="admin-orders-table__actions">
                    {(order.status === "awaiting_payment" || order.status === "whatsapp_pending") && (
                      <button className="btn btn-primary btn-sm" onClick={() => handleMarkPaid(order.id)}>
                        Mark paid
                      </button>
                    )}
                    {order.status === "paid" && (
                      <button className="btn btn-secondary btn-sm" onClick={() => handleMarkDelivered(order.id)}>
                        Mark delivered
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
