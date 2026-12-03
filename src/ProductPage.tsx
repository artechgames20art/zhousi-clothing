import { Link, useParams } from 'react-router-dom';
import productsData from './data/products.json';
import { colorName } from './colorNames';
import type { Product } from './types';

const products = productsData as Product[];

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="page">
        <div className="empty">
          <p>Product not found.</p>
          <Link className="btn primary" to="/">
            Back to catalog
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="page product-page">
      <nav className="breadcrumb">
        <Link to="/">Catalog</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <div className="product-media">
          <img className="product-hero" src={product.image} alt={product.name} />
          {product.swatchImage && (
            <figure className="figure">
              <img src={product.swatchImage} alt={`${product.name} colour range`} loading="lazy" />
              <figcaption>Colour range</figcaption>
            </figure>
          )}
          {product.sizeChartImage && (
            <figure className="figure">
              <img src={product.sizeChartImage} alt={`${product.name} size chart`} loading="lazy" />
              <figcaption>Size chart</figcaption>
            </figure>
          )}
          <a className="btn ghost small" href={product.sheetImage} target="_blank" rel="noreferrer">
            Open original catalogue page
          </a>
        </div>

        <div className="product-info">
          <p className="eyebrow">{product.categoryLabel}</p>
          <h1>{product.name}</h1>
          <p className="sku large">{product.sku}</p>

          <p className="price large">¥{product.price}</p>

          <dl className="specs">
            <div>
              <dt>Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            {product.weight !== null && (
              <div>
                <dt>Fabric weight</dt>
                <dd>{product.weight}g</dd>
              </div>
            )}
            <div>
              <dt>Colourways</dt>
              <dd>{product.colorCount || '—'}</dd>
            </div>
            <div>
              <dt>Style code</dt>
              <dd>{product.sku}</dd>
            </div>
          </dl>

          {product.colors.length > 0 && (
            <div className="color-section">
              <h2>Colours</h2>
              <div className="color-grid">
                {product.colors.map((c, i) => (
                  <div className="color-item" key={`${c.hex}-${i}`}>
                    <span className="swatch" style={{ background: c.hex }} />
                    <span className="color-name">{c.name ?? colorName(c.hex)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="actions">
            <a className="btn primary" href="mailto:sales@zhousi.clothing?subject=Quote%20request%20%E2%80%94%20{product.sku}">
              Request quote
            </a>
            <a className="btn ghost" href="/catalog.pdf" target="_blank" rel="noreferrer">
              Full catalogue
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <div className="section-head">
            <h2>More {product.categoryLabel.toLowerCase()}</h2>
          </div>
          <div className="grid four">
            {related.map((p) => (
              <Link className="card" key={p.id} to={`/product/${p.id}`}>
                <div className="card-media">
                  <img src={p.image} alt={p.name} loading="lazy" />
                  <span className="card-price">¥{p.price}</span>
                </div>
                <div className="card-body">
                  <h3>{p.name}</h3>
                  <p className="sku">{p.sku}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
