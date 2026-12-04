
import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function BuyerDashboard() {
  const [produce, setProduce] = useState([]);
  const [cart, setCart] = useState([]);
  const [deliveryLocation, setDeliveryLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');

  const token = localStorage.getItem('sokolink_token');

  useEffect(() => {
    loadProduce();
    loadOrders();
  }, []);

  async function loadProduce() {
    try {
      const response = await fetch(`${API}/produce`);
      if (!response.ok) throw new Error('Could not load produce.');

      const data = await response.json();
      setProduce(data.filter((item) => item.isAvailable && item.quantity > 0));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadOrders() {
    try {
      const response = await fetch(`${API}/orders/my-orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        setOrders(await response.json());
      }
    } catch {
      setMessage('Could not load your order history.');
    }
  }

  function addToCart(item) {
    setCart((current) => {
      const existing = current.find((entry) => entry.produceId === item.id);

      if (existing) {
        return current.map((entry) =>
          entry.produceId === item.id
            ? {
                ...entry,
                quantity: Math.min(entry.quantity + 1, item.quantity),
              }
            : entry
        );
      }

      return [
        ...current,
        {
          produceId: item.id,
          name: item.name,
          price: Number(item.price),
          unit: item.unit,
          available: item.quantity,
          quantity: 1,
        },
      ];
    });

    setMessage(`${item.name} added to your cart.`);
  }

  function updateQuantity(produceId, quantity) {
    setCart((current) =>
      current.map((item) =>
        item.produceId === produceId
          ? { ...item, quantity: Math.max(1, Math.min(Number(quantity), item.available)) }
          : item
      )
    );
  }

  function removeFromCart(produceId) {
    setCart((current) =>
      current.filter((item) => item.produceId !== produceId)
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProduce = produce.filter((item) =>
    `${item.name} ${item.location} ${item.category?.name || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
      setMessage('Your cart is empty.');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          deliveryLocation,
          items: cart.map((item) => ({
            produceId: item.produceId,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Could not place order.'
        );
      }

      setCart([]);
      setDeliveryLocation('');
      setMessage('Your order has been placed successfully!');
      await loadOrders();
      await loadProduce();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">BUYER CENTRE</span>
      <h1>Buyer dashboard</h1>
      <p className="section-description">
        Discover fresh produce, place orders and track your purchases.
      </p>

      {message && (
        <div className="dashboard-message">
          {message}
          <button
            type="button"
            onClick={() => setMessage('')}
            style={{ float: 'right', border: 0, background: 'none' }}
          >
            ×
          </button>
        </div>
      )}

      <div className="buyer-layout">
        <div>
          <h2>Available produce</h2>

          <input
            className="search-input"
            placeholder="Search produce or location..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {filteredProduce.length === 0 ? (
            <div className="empty-state">
              <div>🥬</div>
              <h3>No available produce found</h3>
              <p>Try another search or check again later.</p>
            </div>
          ) : (
            <div className="produce-grid">
              {filteredProduce.map((item) => (
                <article className="produce-card" key={item.id}>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} />
                  ) : (
                    <div className="produce-placeholder">🌾</div>
                  )}

                  <div className="produce-info">
                    <span className="category-label">
                      {item.category?.name || 'Fresh produce'}
                    </span>

                    <h3>{item.name}</h3>
                    <p>📍 {item.location}</p>

                    <strong>
                      KSh {Number(item.price).toLocaleString()} / {item.unit}
                    </strong>

                    <small>
                      {item.quantity} {item.unit} available
                    </small>

                    <button
                      className="primary-btn"
                      type="button"
                      onClick={() => addToCart(item)}
                    >
                      Add to cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="buyer-cart">
          <h2>Your cart ({cart.length})</h2>

          {cart.length === 0 ? (
            <p className="section-description">
              Your cart is empty. Add produce to get started.
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.produceId}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      KSh {item.price.toLocaleString()} / {item.unit}
                    </small>
                  </div>

                  <input
                    type="number"
                    min="1"
                    max={item.available}
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(item.produceId, event.target.value)
                    }
                  />

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.produceId)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="cart-total">
                <span>Order total</span>
                <strong>KSh {total.toLocaleString()}</strong>
              </div>

              <form onSubmit={placeOrder}>
                <label>Delivery location</label>
                <input
                  required
                  value={deliveryLocation}
                  onChange={(event) =>
                    setDeliveryLocation(event.target.value)
                  }
                  placeholder="Enter delivery location"
                />

                <button
                  className="primary-btn auth-submit"
                  disabled={loading}
                >
                  {loading ? 'Placing order...' : 'Place order'}
                </button>
              </form>
            </>
          )}
        </aside>
      </div>

      <div className="order-history">
        <h2>Your order history</h2>

        {orders.length === 0 ? (
          <p className="section-description">
            Your orders will appear here after checkout.
          </p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id.slice(0, 8).toUpperCase()}</td>
                    <td>
                      {order.items.map((item) => (
                        <div key={item.id}>
                          {item.produce.name} × {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td>
                      KSh {Number(order.totalAmount).toLocaleString()}
                    </td>
                    <td>{order.status}</td>
                    <td>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
