import { useState } from "react";
import { Link } from "react-router";
import { useMyOrders } from "../hooks/useMyOrders.js";
import { changePickupTime, cancelOrder } from "../services/orders.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";
import OrderStatus from "../components/OrderStatus.jsx";

function OrderCard({ order }) {
  const [pickupTime, setPickupTime] = useState(order.pickupTime);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const canModify = order.status === "Received";

  async function handleChangeTime() {
    setMessage("");
    setBusy(true);

    try {
      await changePickupTime(order.id, pickupTime);
      setMessage("Pickup time updated!");
    } catch (err) {
      setMessage(`Update failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?",
    );

    if (!confirmed) return;

    setMessage("");
    setBusy(true);

    try {
      await cancelOrder(order.id);
      setMessage("Order cancelled.");
    } catch (err) {
      setMessage(`Cancellation failed: ${err.message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="card">
      <p className="cart-name">{order.vendorName}</p>

      <p className="muted">
        Pickup {order.pickupTime} · Mahallah {order.mahallah}
      </p>

      <p className="muted">
        {order.items.map((item) => `${item.qty}× ${item.name}`).join(", ")}
      </p>

      <p className="price">RM {order.total.toFixed(2)}</p>

      <p>
        Placed{" "}
        {order.createdAt
          ? order.createdAt.toDate().toLocaleString("en-MY")
          : "just now"}
      </p>

      <OrderStatus status={order.status} />

      {canModify && (
        <div className="order-actions">
          <label htmlFor={`pickup-${order.id}`}>Change pickup time:</label>

          <input
            id={`pickup-${order.id}`}
            type="time"
            min="07:00"
            max="22:00"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          />

          <button
            className="btn"
            onClick={handleChangeTime}
            disabled={busy || !pickupTime}
          >
            Save time
          </button>

          <button className="btn" onClick={handleCancel} disabled={busy}>
            Cancel order
          </button>
        </div>
      )}

      {message && <p className="muted">{message}</p>}
    </li>
  );
}

function OrdersPage() {
  const { orders, loading, error } = useMyOrders();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  if (orders.length === 0) {
    return (
      <section>
        <h2 className="section-title">My orders</h2>
        <p className="muted">
          No orders yet. <Link to="/">Browse vendors</Link>
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">My orders</h2>

      <ul className="order-list">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </ul>
    </section>
  );
}

export default OrdersPage;
