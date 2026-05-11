import { useState, useEffect, useRef } from 'react';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const SSE_URL = `${API_BASE}/sse`;

function App() {
  const [products, setProducts] = useState([]);
  const [newProductName, setNewProductName] = useState('');
  const [connected, setConnected] = useState(false);
  const [status, setStatus] = useState('Connecting...');
  const eventSourceRef = useRef(null);

  useEffect(() => {
    fetch(`${API_BASE}/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => setStatus('Failed to load existing products'));

    const es = new EventSource(SSE_URL);
    eventSourceRef.current = es;

    es.onopen = () => {
      setConnected(true);
      setStatus('Connected');
    };

    es.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.status === 'connected') {
        setConnected(true);
        setStatus(`Connected at ${new Date(data.timestamp).toLocaleTimeString()}`);
      } else if (data.type === 'new_product') {
        setProducts((prev) => [data.product, ...prev]);
      }
    };

    es.onerror = () => {
      setConnected(false);
      setStatus('Disconnected — retrying...');
    };

    return () => es.close();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newProductName.trim()) return;
    try {
      await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProductName.trim() }),
      });
      setNewProductName('');
    } catch {
      setStatus('Failed to create product');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>SSE Real-Time Product Feed</h1>
        <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
          <span className="status-dot" />
          <span className="status-text">{status}</span>
        </div>
      </header>

      <form className="create-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter product name..."
          value={newProductName}
          onChange={(e) => setNewProductName(e.target.value)}
          className="name-input"
        />
        <button type="submit" className="create-btn">
          Create Product
        </button>
      </form>

      <section className="product-feed">
        <h2>Product Feed ({products.length})</h2>
        {products.length === 0 ? (
          <p className="empty">No products yet. Create one above!</p>
        ) : (
          <ul className="product-list">
            {products.map((product) => (
              <li key={product.id} className="product-item">
                <strong className="product-name">{product.name}</strong>
                <span className="product-id">ID: {product.id}</span>
                <span className="product-time">
                  {new Date(product.createdAt).toLocaleTimeString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
