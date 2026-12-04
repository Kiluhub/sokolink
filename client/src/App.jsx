import { useEffect, useState } from 'react';
import './App.css';

import FarmerDashboard from './FarmerDashboard';
import BuyerDashboard from './BuyerDashboard';
import AdminDashboard from './AdminDashboard';
import MarketIntelligence from './MarketIntelligence';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function App() {
  const [page, setPage] = useState('home');
  const [produce, setProduce] = useState([]);
  const [markets, setMarkets] = useState([]);
  const [prices, setPrices] = useState([]);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('sokolink_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(
    () => localStorage.getItem('sokolink_token') || ''
  );

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');

  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'BUYER',
    location: '',
    phone: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [produceRes, marketsRes, pricesRes] = await Promise.all([
        fetch(`${API}/produce`),
        fetch(`${API}/markets`),
        fetch(`${API}/market-prices`),
      ]);

      if (produceRes.ok) setProduce(await produceRes.json());
      if (marketsRes.ok) setMarkets(await marketsRes.json());
      if (pricesRes.ok) setPrices(await pricesRes.json());
    } catch {
      setMessage('Could not connect to the server. Please check the API.');
    }
  }

  async function handleAuth(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const endpoint = page === 'register' ? 'register' : 'login';

    const payload =
      page === 'register'
        ? authForm
        : {
            email: authForm.email,
            password: authForm.password,
          };

    try {
      const response = await fetch(`${API}/auth/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Authentication failed'
        );
      }

      if (endpoint === 'register') {
        setMessage('Account created successfully. Please log in.');
        setPage('login');
      } else {
        localStorage.setItem('sokolink_token', data.access_token);
        localStorage.setItem('sokolink_user', JSON.stringify(data.user));

        setToken(data.access_token);
        setUser(data.user);

        // Send each account to its own dashboard.
        if (data.user.role === 'FARMER') {
          setPage('farmer');
        } else if (data.user.role === 'BUYER') {
          setPage('buyer');
        } else if (data.user.role === 'ADMIN') {
          setPage('admin');
        } else {
          setPage('home');
        }

        setMessage(`Welcome to SokoLink, ${data.user.name}!`);
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('sokolink_token');
    localStorage.removeItem('sokolink_user');

    setToken('');
    setUser(null);
    setPage('home');
    setMessage('You have been logged out.');
  }

  const filteredProduce = produce.filter((item) =>
    `${item.name} ${item.location} ${item.category?.name || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => setPage('home')}>
          <span className="brand-icon">S</span>
          <span>
            Soko<span className="brand-green">Link</span>
          </span>
        </button>

        <nav>
          <button onClick={() => setPage('home')}>Home</button>

          <button onClick={() => setPage('marketplace')}>
            Marketplace
          </button>

          <button onClick={() => setPage('prices')}>
            Market Prices
          </button>

          {user?.role === 'FARMER' && (
            <button onClick={() => setPage('farmer')}>
              Farmer Dashboard
            </button>
          )}

          {user?.role === 'BUYER' && (
            <button onClick={() => setPage('buyer')}>
              Buyer Dashboard
            </button>
          )}

          {user?.role === 'ADMIN' && (
            <button onClick={() => setPage('admin')}>
              Admin Dashboard
            </button>
          )}

          {user && <span className="nav-user">{user.name}</span>}

          {user ? (
            <button className="nav-cta" onClick={logout}>
              Logout
            </button>
          ) : (
            <>
              <button onClick={() => setPage('login')}>
                Login
              </button>

              <button
                className="nav-cta"
                onClick={() => setPage('register')}
              >
                Join SokoLink
              </button>
            </>
          )}
        </nav>
      </header>

      {message && (
        <div className="notice">
          {message}
          <button onClick={() => setMessage('')}>×</button>
        </div>
      )}

      {page === 'home' && (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="eyebrow">GROWING TOGETHER</span>

              <h1>
                From Farm to Market.
                <br />
                <span>Without the Middlemen.</span>
              </h1>

              <p>
                Connecting farmers directly with buyers. Discover fresh
                produce, fair prices, and better market opportunities.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() => setPage('marketplace')}
                >
                  Explore Marketplace <span>→</span>
                </button>

                <button
                  className="outline-btn"
                  onClick={() => {
                    setAuthForm({ ...authForm, role: 'FARMER' });
                    setPage('register');
                  }}
                >
                  Join as a Farmer
                </button>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>Direct</strong>
                  <small>Farmer connections</small>
                </div>

                <div>
                  <strong>Fresh</strong>
                  <small>Local produce</small>
                </div>

                <div>
                  <strong>Fair</strong>
                  <small>Market opportunities</small>
                </div>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <span className="eyebrow">DISCOVER SOKOLINK</span>
                <h2>A better way to trade produce</h2>
              </div>

              <button
                className="text-link"
                onClick={() => setPage('marketplace')}
              >
                View marketplace →
              </button>
            </div>

            <div className="feature-grid">
              <article className="feature-card">
                <div className="feature-icon">🌱</div>
                <h3>For Farmers</h3>
                <p>
                  List your harvest, reach more buyers, and manage orders
                  in one place.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">🛒</div>
                <h3>For Buyers</h3>
                <p>
                  Find fresh local produce and connect directly with farmers.
                </p>
              </article>

              <article className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Market Intelligence</h3>
                <p>
                  Compare recorded market prices and make more informed
                  decisions.
                </p>
              </article>
            </div>
          </section>

          <section className="market-strip">
            <div>
              <span className="eyebrow">LOCAL CONNECTIONS</span>
              <h2>Markets connected to opportunity.</h2>
              <p>Explore markets available on SokoLink.</p>
            </div>

            <div className="market-pills">
              {markets.map((market) => (
                <span key={market.id}>{market.name}</span>
              ))}
            </div>
          </section>
        </>
      )}

      {/* FARMER DASHBOARD */}
      {page === 'farmer' && user?.role === 'FARMER' && (
        <FarmerDashboard />
      )}

      {/* BUYER DASHBOARD */}
      {page === 'buyer' && user?.role === 'BUYER' && (
        <BuyerDashboard />
      )}

      {/* ADMIN DASHBOARD */}
      {page === 'admin' && user?.role === 'ADMIN' && (
        <AdminDashboard />
      )}

      {page === 'marketplace' && (
        <section className="section page-section">
          <span className="eyebrow">FRESH FROM THE FARM</span>
          <h1>Explore the marketplace</h1>

          <p className="section-description">
            Discover produce listed by farmers.
          </p>

          <input
            className="search-input"
            placeholder="Search produce, location or category..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {filteredProduce.length === 0 ? (
            <div className="empty-state">
              <div>🥬</div>
              <h3>No produce listings yet</h3>
              <p>New farmer listings will appear here.</p>

              {user?.role === 'FARMER' && (
                <p>Your farmer account is ready for listing features.</p>
              )}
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
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {page === 'prices' && <MarketIntelligence />}

      {page === 'prices' && false && (
        <section className="section page-section">
          <span className="eyebrow">PRICE INTELLIGENCE</span>
          <h1>Market price information</h1>

          <p className="section-description">
            Compare prices recorded across available markets.
          </p>

          {prices.length === 0 ? (
            <div className="empty-state">
              <div>📈</div>
              <h3>No price records available yet</h3>
              <p>
                Market price records will appear here once an administrator
                adds them.
              </p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Produce</th>
                    <th>Market</th>
                    <th>Price</th>
                    <th>Date recorded</th>
                  </tr>
                </thead>

                <tbody>
                  {prices.map((record) => (
                    <tr key={record.id}>
                      <td>{record.produce?.name}</td>
                      <td>{record.market?.name}</td>
                      <td>
                        KSh {Number(record.price).toLocaleString()}
                      </td>
                      <td>
                        {new Date(record.recordedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {(page === 'login' || page === 'register') && (
        <section className="auth-section">
          <form className="auth-card" onSubmit={handleAuth}>
            <span className="eyebrow">
              {page === 'register'
                ? 'BECOME PART OF THE NETWORK'
                : 'WELCOME BACK'}
            </span>

            <h1>
              {page === 'register'
                ? 'Create your account'
                : 'Welcome back'}
            </h1>

            <p>
              {page === 'register'
                ? 'Join farmers and buyers building better market connections.'
                : 'Log in to continue to your SokoLink account.'}
            </p>

            {page === 'register' && (
              <>
                <label>Full name</label>
                <input
                  required
                  value={authForm.name}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, name: e.target.value })
                  }
                  placeholder="Your full name"
                />
              </>
            )}

            <label>Email address</label>
            <input
              type="email"
              required
              value={authForm.email}
              onChange={(e) =>
                setAuthForm({ ...authForm, email: e.target.value })
              }
              placeholder="you@example.com"
            />

            <label>Password</label>
            <input
              type="password"
              required
              minLength="8"
              value={authForm.password}
              onChange={(e) =>
                setAuthForm({ ...authForm, password: e.target.value })
              }
              placeholder="At least 8 characters"
            />

            {page === 'register' && (
              <>
                <label>Account type</label>
                <select
                  value={authForm.role}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, role: e.target.value })
                  }
                >
                  <option value="BUYER">Buyer</option>
                  <option value="FARMER">Farmer</option>
                </select>

                <label>Location</label>
                <input
                  value={authForm.location}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, location: e.target.value })
                  }
                  placeholder="e.g. Kitui"
                />

                <label>Phone number (optional)</label>
                <input
                  value={authForm.phone}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, phone: e.target.value })
                  }
                  placeholder="Your phone number"
                />
              </>
            )}

            <button className="primary-btn auth-submit" disabled={loading}>
              {loading
                ? 'Please wait...'
                : page === 'register'
                  ? 'Create account'
                  : 'Log in'}
            </button>

            <div className="auth-switch">
              {page === 'register'
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                type="button"
                onClick={() => {
                  setMessage('');
                  setPage(page === 'register' ? 'login' : 'register');
                }}
              >
                {page === 'register' ? 'Log in' : 'Sign up'}
              </button>
            </div>
          </form>
        </section>
      )}

      <footer>
        <div className="footer-brand">
          Soko<span>Link</span>
        </div>

        <p>
          Connecting farmers. Empowering buyers. Strengthening markets.
        </p>

        <small>© 2026 SokoLink. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;