
import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function FarmerDashboard() {
  const token = localStorage.getItem('sokolink_token');
  const user = JSON.parse(localStorage.getItem('sokolink_user') || 'null');

  const [categories, setCategories] = useState([]);
  const [listings, setListings] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [updatingOrder, setUpdatingOrder] = useState(null);
  const [message, setMessage] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    unit: 'kg',
    location: '',
    categoryId: '',
    imageUrl: '',
  });

  useEffect(() => {
    loadCategories();
    loadListings();
    loadOrders();
  }, []);

  async function loadCategories() {
    try {
      const response = await fetch(`${API}/categories`);
      if (!response.ok) throw new Error('Could not load categories');

      const data = await response.json();
      setCategories(Array.isArray(data) ? data : data.data || []);

      const categoryList = Array.isArray(data) ? data : data.data || [];

      if (categoryList.length > 0) {
        setForm((current) => ({
          ...current,
          categoryId: current.categoryId || categoryList[0].id,
        }));
      }
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadListings() {
    try {
      const response = await fetch(`${API}/produce`);
      if (!response.ok) throw new Error('Could not load produce');

      const data = await response.json();
      const items = Array.isArray(data) ? data : data.data || [];

      setListings(items.filter((item) => item.farmerId === user?.id));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function loadOrders() {
    setOrdersLoading(true);

    try {
      const response = await fetch(`${API}/orders/farmer-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not load incoming orders');
      }

      setOrders(Array.isArray(data) ? data : data.data || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setOrdersLoading(false);
    }
  }

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function submitListing(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API}/produce`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          quantity: Number(form.quantity),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Could not create listing'
        );
      }

      setMessage('Your produce has been listed successfully!');

      setForm({
        name: '',
        description: '',
        price: '',
        quantity: '',
        unit: 'kg',
        location: '',
        categoryId: categories[0]?.id || '',
        imageUrl: '',
      });

      await loadListings();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateOrderStatus(orderId, status) {
    setUpdatingOrder(orderId);
    setMessage('');

    try {
      const response = await fetch(`${API}/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not update order status');
      }

      setMessage(`Order successfully updated to ${status}.`);

      await loadOrders();
      await loadListings();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUpdatingOrder(null);
    }
  }

  function statusClass(status) {
    return `order-status status-${status.toLowerCase()}`;
  }

  function formatStatus(status) {
    if (!status) return 'Unknown';
    return status.charAt(0) + status.slice(1).toLowerCase();
  }

  return (
    <section className="section page-section">
      <span className="eyebrow">FARMER CENTRE</span>
      <h1>Farmer dashboard</h1>

      <p className="section-description">
        Publish your harvest, manage incoming orders and track sales.
      </p>

      {message && (
        <div className="dashboard-message">
          {message}
          <button
            type="button"
            onClick={() => setMessage('')}
            aria-label="Dismiss message"
          >
            ×
          </button>
        </div>
      )}

      <section className="farmer-orders">
        <div className="dashboard-section-heading">
          <div>
            <span className="eyebrow">CUSTOMER REQUESTS</span>
            <h2>Incoming orders</h2>
          </div>

          <button
            type="button"
            className="refresh-btn"
            onClick={loadOrders}
            disabled={ordersLoading}
          >
            {ordersLoading ? 'Refreshing...' : '↻ Refresh'}
          </button>
        </div>

        {ordersLoading ? (
          <p>Loading incoming orders...</p>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div>📦</div>
            <h3>No incoming orders yet</h3>
            <p>Orders from buyers will appear here.</p>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order) => {
              const farmerItems = order.items.filter(
                (item) => item.produce?.farmerId === user?.id
              );

              return (
                <article className="farmer-order-card" key={order.id}>
                  <div className="order-card-header">
                    <div>
                      <span className="order-reference">
                        Order #{order.id.slice(0, 8)}
                      </span>
                      <p>{new Date(order.createdAt).toLocaleString()}</p>
                    </div>

                    <span className={statusClass(order.status)}>
                      {formatStatus(order.status)}
                    </span>
                  </div>

                  <div className="order-buyer">
                    <h3>Buyer information</h3>
                    <p>
                      <strong>Name:</strong>{' '}
                      {order.buyer?.name || 'Not provided'}
                    </p>
                    <p>
                      <strong>Phone:</strong>{' '}
                      {order.buyer?.phone || 'Not provided'}
                    </p>
                    <p>
                      <strong>Location:</strong> {order.deliveryLocation}
                    </p>
                  </div>

                  <div className="order-products">
                    <h3>Ordered produce</h3>

                    {farmerItems.map((item) => (
                      <div className="order-product-row" key={item.id}>
                        <div>
                          <strong>{item.produce.name}</strong>
                          <small>
                            {item.quantity} {item.produce.unit} × KSh{' '}
                            {Number(item.unitPrice).toLocaleString()}
                          </small>
                        </div>

                        <strong>
                          KSh{' '}
                          {(
                            Number(item.unitPrice) * item.quantity
                          ).toLocaleString()}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="order-actions">
                    {order.status === 'PENDING' && (
                      <>
                        <button
                          type="button"
                          className="accept-btn"
                          disabled={updatingOrder !== null}
                          onClick={() =>
                            updateOrderStatus(order.id, 'ACCEPTED')
                          }
                        >
                          {updatingOrder === order.id ? 'Updating...' : 'Accept order'}
                        </button>

                        <button
                          type="button"
                          className="reject-btn"
                          disabled={updatingOrder !== null}
                          onClick={() =>
                            updateOrderStatus(order.id, 'REJECTED')
                          }
                        >
                          Reject order
                        </button>
                      </>
                    )}

                    {order.status === 'ACCEPTED' && (
                      <button
                        type="button"
                        className="accept-btn"
                        disabled={updatingOrder !== null}
                        onClick={() =>
                          updateOrderStatus(order.id, 'PROCESSING')
                        }
                      >
                        Start processing
                      </button>
                    )}

                    {order.status === 'PROCESSING' && (
                      <button
                        type="button"
                        className="accept-btn"
                        disabled={updatingOrder !== null}
                        onClick={() =>
                          updateOrderStatus(order.id, 'COMPLETED')
                        }
                      >
                        Mark completed
                      </button>
                    )}

                    {['COMPLETED', 'REJECTED', 'CANCELLED'].includes(
                      order.status
                    ) && (
                      <p className="order-finished">
                        This order is {formatStatus(order.status).toLowerCase()}.
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="dashboard-grid">
        <form className="listing-form" onSubmit={submitListing}>
          <h2>Add new produce</h2>

          <label>Produce name</label>
          <input
            name="name"
            required
            value={form.name}
            onChange={updateField}
            placeholder="e.g. Fresh tomatoes"
          />

          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={updateField}
            placeholder="Describe your produce"
          />

          <div className="form-row">
            <div>
              <label>Price (KSh per unit)</label>
              <input
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={form.price}
                onChange={updateField}
              />
            </div>

            <div>
              <label>Quantity</label>
              <input
                name="quantity"
                type="number"
                min="1"
                step="1"
                required
                value={form.quantity}
                onChange={updateField}
              />
            </div>
          </div>

          <label>Unit</label>
          <select name="unit" value={form.unit} onChange={updateField}>
            <option value="kg">Kilograms (kg)</option>
            <option value="bag">Bags</option>
            <option value="crate">Crates</option>
            <option value="piece">Pieces</option>
            <option value="tonne">Tonnes</option>
          </select>

          <label>Location</label>
          <input
            name="location"
            required
            value={form.location}
            onChange={updateField}
            placeholder="e.g. Kitui"
          />

          <label>Category</label>
          <select
            name="categoryId"
            required
            value={form.categoryId}
            onChange={updateField}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          <label>Image URL (optional)</label>
          <input
            name="imageUrl"
            type="url"
            value={form.imageUrl}
            onChange={updateField}
            placeholder="https://example.com/image.jpg"
          />

          <button
            className="primary-btn auth-submit"
            disabled={loading || categories.length === 0}
          >
            {loading ? 'Publishing...' : 'Publish produce'}
          </button>
        </form>

        <div className="farmer-listings">
          <h2>Your listings</h2>
          <p className="section-description">
            Produce currently available under your account.
          </p>

          {listings.length === 0 ? (
            <div className="empty-state">
              <div>🌾</div>
              <h3>No listings yet</h3>
              <p>Your published produce will appear here.</p>
            </div>
          ) : (
            listings.map((item) => (
              <article className="farmer-listing" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {item.location} · {item.quantity} {item.unit}
                  </p>
                  <strong>
                    KSh {Number(item.price).toLocaleString()} / {item.unit}
                  </strong>
                </div>

                <span className={item.isAvailable ? 'available' : 'unavailable'}>
                  {item.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
