import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import productsData from './data/products.json';
import { CATEGORIES, CATEGORY_LABEL, type CategoryKey, type Product } from './types';
import { colorName } from './colorNames';

const products = productsData as Product[];

type SortKey = 'price-asc' | 'price-desc' | 'name';

export function useCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryKey>('All');
  const [sort, setSort] = useState<SortKey>('price-asc');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => (category === 'All' ? true : p.category === category))
      .filter((p) =>
        q ? `${p.name} ${p.sku} ${p.fabric}`.toLowerCase().includes(q) : true,
      )
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name);
        return sort === 'price-asc' ? a.price - b.price : b.price - a.price;
      });
  }, [query, category, sort]);

  return { query, setQuery, category, setCategory, sort, setSort, filtered };
}

export default function Home() {
  const { query, setQuery, category, setCategory, sort, setSort, filtered } = useCatalog();

  const cheapest = Math.min(...products.map((p) => p.price));
  const featured = [...products].sort((a, b) => a.price - b.price).slice(0, 4);

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Cost-effective series · 55 styles</p>
          <h1>
            zhousi <span>clothing</span>
          </h1>
          <p className="hero-copy">
            Blank-apparel essentials built for wholesale and private label. Every style ships with
            full size charts, colour ranges and cost-effective factory pricing.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#catalog">
              Browse catalog
            </a>
            <a className="btn ghost" href="/catalog.pdf" target="_blank" rel="noreferrer">
              Download catalog PDF
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Styles</dt>
              <dd>{products.length}</dd>
            </div>
            <div>
              <dt>Starting at</dt>
              <dd>¥{cheapest}</dd>
            </div>
            <div>
              <dt>Categories</dt>
              <dd>{CATEGORIES.length - 1}</dd>
            </div>
          </dl>
        </div>
        <div className="hero-media">
          <img src={products[12].image} alt={products[12].name} />
        </div>
      </section>

      <section className="featured">
        <div className="section-head">
          <h2>Best sellers</h2>
          <p>Highest-volume staples from the series</p>
        </div>
        <div className="grid four">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section id="catalog" className="catalog">
        <div className="section-head">
          <h2>Full catalog</h2>
          <p>Every style with fabric, colour range and measurements</p>
        </div>

        <div className="controls">
          <input
            className="search"
            type="search"
            placeholder="Search name, SKU or fabric…"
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
                {CATEGORY_LABEL[c]}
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
        </div>

        <p className="result-count">
          {filtered.length} {filtered.length === 1 ? 'style' : 'styles'}
        </p>

        {filtered.length === 0 ? (
          <div className="empty">
            <p>No styles match your filters.</p>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid three">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="cta">
        <div>
          <h2>Need a custom run?</h2>
          <p>
            Every style is available for private label. Ask for a quote on bulk quantities, custom
            sizing or additional colourways.
          </p>
        </div>
        <a className="btn primary" href="mailto:sales@zhousi.clothing">
          Request a quote
        </a>
      </section>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="card" to={`/product/${product.id}`}>
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="card-price">¥{product.price}</span>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="sku">{product.sku}</p>
        <p className="fabric">{product.fabric}</p>
        <div className="card-foot">
          <span className="tag">{product.categoryLabel.replace(/s$/, '')}</span>
          {product.colors.length > 0 && (
            <span className="swatches-mini">
              {product.colors.slice(0, 6).map((c, i) => (
                <i key={`${c.hex}-${i}`} style={{ background: c.hex }} title={c.name ?? colorName(c.hex)} />
              ))}
              {product.colorCount > 6 && <em>+{product.colorCount - 6}</em>}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
