
import { useEffect, useState } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// Handles different API response formats
function getList(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.items)) return response.items;
  if (Array.isArray(response?.results)) return response.results;
  if (Array.isArray(response?.data?.items)) return response.data.items;
  return [];
}

export default function AdminDashboard() {
  const token = localStorage.getItem('sokolink_token');

  const [markets, setMarkets] = useState([]);
  const [produce, setProduce] = useState([]);
  const [prices, setPrices] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const [marketForm, setMarketForm] = useState({
    name: '',
    location: '',
  });

  const [priceForm, setPriceForm] = useState({
    produceId: '',
    marketId: '',
    price: '',
    source: '',
  });

  async function request(path, options = {}) {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || 'Request failed');
    }

    return data;
  }

  async function loadData() {
    try {
      const [marketResponse, produceResponse, priceResponse] =
        await Promise.all([
          request('/markets'),
          request('/produce'),
          request('/market-prices'),
        ]);

      const marketData = getList(marketResponse);
      const produceData = getList(produceResponse);
      const priceData = getList(priceResponse);

      setMarkets(marketData);
      setProduce(produceData);
      setPrices(priceData);

      setPriceForm((old) => ({
        ...old,
        produceId: old.produceId || produceData[0]?.id || '',
        marketId: old.marketId || marketData[0]?.id || '',
      }));
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createMarket(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await request('/markets', {
        method: 'POST',
        body: JSON.stringify(marketForm),
      });

      setMarketForm({ name: '', location: '' });
      setMessage('Market created successfully.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function recordPrice(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await request('/market-prices', {
        method: 'POST',
        body: JSON.stringify({
          ...priceForm,
          price: Number(priceForm.price),
        }),
      });

      setPriceForm((old) => ({
        ...old,
        price: '',
        source: '',
      }));

      setMessage('Market price recorded successfully.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteMarket(id) {
    if (!window.confirm('Delete this market?')) return;

    try {
      await request(`/markets/${id}`, {
        method: 'DELETE',
      });

      setMessage('Market deleted.');
      await loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main className="section page-section admin-dashboard">
      <span className="eyebrow">SOKOLINK ADMINISTRATION</span>

      <h1>Admin Dashboard</h1>

      <p className="section-description">
        Manage markets and maintain market price records.
      </p>

      {message && (
        <div className="notice">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      <div className="admin-stats">
        <article>
          <strong>{markets.length}</strong>
          <span>Markets</span>
        </article>

        <article>
          <strong>{produce.length}</strong>
          <span>Produce listings</span>
        </article>

        <article>
          <strong>{prices.length}</strong>
          <span>Price records</span>
        </article>
      </div>

      <section className="admin-panel">
        <h2>Add a market</h2>

        <form onSubmit={createMarket} className="admin-form">
          <input
            required
            placeholder="Market name"
            value={marketForm.name}
            onChange={(e) =>
              setMarketForm({
                ...marketForm,
                name: e.target.value,
              })
            }
          />

          <input
            required
            placeholder="Location"
            value={marketForm.location}
            onChange={(e) =>
              setMarketForm({
                ...marketForm,
                location: e.target.value,
              })
            }
          />

          <button className="primary-btn" disabled={loading}>
            Add Market
          </button>
        </form>

        <h3>Existing markets</h3>

        <div className="admin-list">
          {markets.map((market) => (
            <div className="admin-list-row" key={market.id}>
              <div>
                <strong>{market.name}</strong>
                <small>{market.location}</small>
              </div>

              <button
                className="reject-btn"
                onClick={() => deleteMarket(market.id)}
              >
                Delete
              </button>
            </div>
          ))}

          {!markets.length && <p>No markets available.</p>}
        </div>
      </section>

      <section className="admin-panel">
        <h2>Record market price</h2>

        <form onSubmit={recordPrice} className="admin-form">
          <label>Produce</label>

          <select
            required
            value={priceForm.produceId}
            onChange={(e) =>
              setPriceForm({
                ...priceForm,
                produceId: e.target.value,
              })
            }
          >
            <option value="">
              {produce.length
                ? 'Select produce'
                : 'No produce listings available'}
            </option>

            {produce.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Market</label>

          <select
            required
            value={priceForm.marketId}
            onChange={(e) =>
              setPriceForm({
                ...priceForm,
                marketId: e.target.value,
              })
            }
          >
            <option value="">
              {markets.length
                ? 'Select market'
                : 'No markets available'}
            </option>

            {markets.map((market) => (
              <option key={market.id} value={market.id}>
                {market.name}
              </option>
            ))}
          </select>

          <label>Price (KSh)</label>

          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Enter price"
            value={priceForm.price}
            onChange={(e) =>
              setPriceForm({
                ...priceForm,
                price: e.target.value,
              })
            }
          />

          <label>Source (optional)</label>

          <input
            placeholder="e.g. Market survey"
            value={priceForm.source}
            onChange={(e) =>
              setPriceForm({
                ...priceForm,
                source: e.target.value,
              })
            }
          />

          <button
            className="primary-btn"
            disabled={loading || !produce.length || !markets.length}
          >
            Record Price
          </button>
        </form>
      </section>

      <section className="admin-panel">
        <h2>Recent price records</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produce</th>
                <th>Market</th>
                <th>Price</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {prices.map((record) => (
                <tr key={record.id}>
                  <td>{record.produce?.name || 'Unknown'}</td>
                  <td>{record.market?.name || 'Unknown'}</td>
                  <td>
                    KSh {Number(record.price).toLocaleString()}
                  </td>
                  <td>
                    {new Date(record.recordedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}

              {!prices.length && (
                <tr>
                  <td colSpan="4">No price records yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
