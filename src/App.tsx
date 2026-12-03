import { createBrowserRouter, Link, Outlet, useLocation } from 'react-router-dom';
import Home from './Home';
import ProductPage from './ProductPage';

function Header() {
  const { pathname } = useLocation();
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" to="/">
          zhousi<span>clothing</span>
        </Link>
        <nav className="site-nav">
          <Link className={pathname === '/' ? 'active' : ''} to="/">
            Catalog
          </Link>
          <a href="/catalog.pdf" target="_blank" rel="noreferrer">
            Catalogue PDF
          </a>
          <a href="mailto:sales@zhousi.clothing">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <p className="brand small">
            zhousi<span>clothing</span>
          </p>
          <p className="muted">Cost-effective blank apparel · wholesale &amp; private label</p>
        </div>
        <div className="footer-links">
          <Link to="/">Catalog</Link>
          <a href="/catalog.pdf" target="_blank" rel="noreferrer">
            Catalogue PDF
          </a>
          <a href="mailto:sales@zhousi.clothing">sales@zhousi.clothing</a>
        </div>
      </div>
    </footer>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: 'product/:id', element: <ProductPage /> },
    ],
  },
]);

export default router;
