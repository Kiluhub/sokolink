import { useEffect, useState } from 'react';
import './MarketIntelligence.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function getList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  return [];
}

function money(value) {
  return `KSh ${Number(value).toLocaleString('en-KE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function MarketIntelligence() {
  const [produce, setProduce] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [comparison, setComparison] = useState([]);
  const [history, setHistory] = useState([]);
  const [loadingProduce, setLoadingProduce] = useState(true);
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadProduce() {
      try {
        const response = await fetch(`${API}/produce`);
        if (!response.ok) throw new Error('Could not load produce.');

        const data = getList(await response.json());
        setProduce(data);
        if (data.length) setSelectedId(data[0].id);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoadingProduce(false);
      }
    }

    loadProduce();
  }, []);

  useEffect(() => {
    if (!selectedId) {
      setComparison([]);
      setHistory([]);
      return;
    }

    let active = true;

    async function loadPrices() {
      setLoadingPrices(true);
      setError('');

      try {
        const [compareResponse, historyResponse] = await Promise.all([
          fetch(`${API}/market-prices/compare/${selectedId}`),
          fetch(`${API}/market-prices/history/${selectedId}`),
        ]);

        if (!compareResponse.ok || !historyResponse.ok) {
          throw new Error('Could not load price intelligence data.');
        }

        const [compareData, historyData] = await Promise.all([
          compareResponse.json(),
          historyResponse.json(),
        ]);

        if (active) {
          setComparison(getList(compareData));
          setHistory(getList(historyData));
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoadingPrices(false);
      }
    }

    loadPrices();

    return () => {
      active = false;
    };
  }, [selectedId]);

  const values = comparison.map((record) => Number(record.price));
  const lowest = values.length ? Math.min(...values) : null;
  const highest = values.length ? Math.max(...values) : null;
  const average = values.length
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : null;

  const selectedProduce = produce.find((item) => item.id === selectedId);
  const historyMaximum = Math.max(
    1,
    ...history.map((record) => Number(record.price))
  );

  return (
    <main className="section page-section intelligence-page">
      <span className="eyebrow">SOKOLINK MARKET INTELLIGENCE</span>
      <h1>Market Price Intelligence</h1>
      <p className="section-description">
        Compare recorded produce prices across markets and review historical
        price records to make more informed buying and selling decisions.
      </p>

      {error && <div className="dashboard-message">{error}</div>}

      <section className="intelligence-selector">
        <label htmlFor="intelligence-produce">Select produce</label>
        <select
          id="intelligence-produce"
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          disabled={loadingProduce || produce.length === 0}
        >
          {loadingProduce && <option>Loading produce...</option>}
          {!loadingProduce && produce.length === 0 && (
            <option value="">No produce available</option>
          )}
          {produce.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
        {selectedProduce && (
          <p>
            Showing recorded prices for <strong>{selectedProduce.name}</strong>.
            Prices are displayed in Kenyan shillings.
          </p>
        )}
      </section>

      {loadingPrices ? (
        <div className="empty-state">Loading price intelligence...</div>
      ) : (
        <>
          <section className="intelligence-stats">
            <article>
              <span>Lowest recorded price</span>
              <strong>{lowest === null ? '—' : money(lowest)}</strong>
            </article>
            <article>
              <span>Highest recorded price</span>
              <strong>{highest === null ? '—' : money(highest)}</strong>
            </article>
            <article>
              <span>Average recorded price</span>
              <strong>{average === null ? '—' : money(average)}</strong>
            </article>
            <article>
              <span>Markets with records</span>
              <strong>{comparison.length}</strong>
            </article>
          </section>

          <section className="intelligence-panel">
            <div className="intelligence-heading">
              <div>
                <span className="eyebrow">MARKET COMPARISON</span>
                <h2>Compare prices by market</h2>
              </div>
              <span>{comparison.length} price records</span>
            </div>

            {comparison.length === 0 ? (
              <div className="empty-state">
                <h3>No comparison data yet</h3>
                <p>
                  An administrator must record prices for this produce before
                  market comparisons can be displayed.
                </p>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Market</th>
                      <th>Location</th>
                      <th>Recorded price</th>
                      <th>Date recorded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((record) => (
                      <tr key={record.id}>
                        <td>{record.market?.name || 'Unknown market'}</td>
                        <td>{record.market?.location || '—'}</td>
                        <td><strong>{money(record.price)}</strong></td>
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

          <section className="intelligence-panel">
            <div className="intelligence-heading">
              <div>
                <span className="eyebrow">HISTORICAL RECORDS</span>
                <h2>Price history</h2>
              </div>
              <span>{history.length} historical records</span>
            </div>

            {history.length === 0 ? (
              <div className="empty-state">
                <h3>No price history available</h3>
                <p>
                  Historical records will appear here as administrators record
                  prices over time.
                </p>
              </div>
            ) : (
              <div className="price-history">
                {history.map((record) => (
                  <div className="history-row" key={record.id}>
                    <div className="history-details">
                      <strong>{record.market?.name || 'Unknown market'}</strong>
                      <small>
                        {new Date(record.recordedAt).toLocaleDateString()}
                      </small>
                    </div>
                    <div className="history-bar-area">
                      <div className="history-bar-track">
                        <div
                          className="history-bar"
                          style={{
                            width: `${Math.max(
                              3,
                              (Number(record.price) / historyMaximum) * 100
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                    <strong className="history-price">
                      {money(record.price)}
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>

          <p className="intelligence-disclaimer">
            This information is based on prices recorded in SokoLink. It is
            historical market data, not a guaranteed current market quotation.
            Actual prices may change.
          </p>
        </>
      )}
    </main>
  );
}
