import { useMemo, useState } from 'react';
import productsData from './data/products.json';
import { CATEGORIES, categorize, type Category, type Product } from './types';

const products = productsData as Product[];

type SortKey = 'price-asc' | 'price-desc' | 'name';

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [sort, setSort] = useState<SortKey>('price-asc');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (category === 'All' ? true : categorize(p) === category))
      .filter((p) =>
        q ? `${p.name} ${p.sku} ${p.material}`.toLowerCase().includes(q) : true,
      )
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        const av = a.price ?? Number.POSITIVE_INFINITY;
        const bv = b.price ?? Number.POSITIVE_INFINITY;
        return sort === 'price-asc' ? av - bv : bv - av;
      });
  }, [query, category, sort]);

  const cheapest = products.reduce(
    (min, p) => (p.price !== null && p.price < min ? p.price : min),
    Number.POSITIVE_INFINITY,
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>T-Shirt — Cost-effective series</h1>
          <p className="subtitle">
            {products.length} products · from ¥{cheapest} · source:{' '}
            <a href="/catalog.pdf" target="_blank" rel="noreferrer">
              catalog.pdf
            </a>
          </p>
        </div>
      </header>

      <section className="controls">
        <input
          className="search"
          type="search"
          placeholder="Search name, SKU or material…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search products"
        />
        <div className="chips" role="tablist" aria-label="Category filter">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              className={category === c ? 'chip active' : 'chip'}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          className="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          aria-label="Sort products"
        >
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name: A–Z</option>
        </select>
      </section>

      {filtered.length === 0 ? (
        <p className="empty">No products match your filters.</p>
      ) : (
        <div className="grid">
          {filtered.map((p) => (
            <article key={`${p.page}-${p.sku}`} className="card">
              <div className="card-top">
                <h2>{p.name}</h2>
                <span className="price">{p.price !== null ? `¥${p.price}` : '—'}</span>
              </div>
              <p className="sku">{p.sku || 'No SKU'}</p>
              <p className="material">{p.material}</p>
              <span className="tag">{categorize(p)}</span>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
