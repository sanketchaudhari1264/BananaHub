import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';
import Icon from './components/common/Icon';
import Logo from './components/common/Logo';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Products from './pages/products/Products';
import ProductDetail from './pages/products/ProductDetail';
import Contact from './pages/contact/Contact';

const copy = {
  mr: {
    home: 'मुख्यपृष्ठ', about: 'आमच्याबद्दल', products: 'उत्पादने', contact: 'संपर्क', language: 'English',
    footerText: 'केळी उत्पादकांसाठी रोजचे बाजारभाव आणि उपयुक्त माहिती.',
    footerRights: 'सर्व हक्क राखीव.',
  },
  en: {
    home: 'Home', about: 'About', products: 'Products', contact: 'Contact', language: 'मराठी',
    footerText: 'Daily banana market rates and useful information for farmers.',
    footerRights: 'All rights reserved.',
  },
};

function NavBar({ lang, setLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const location = useLocation();
  const navItems = [
    { label: t.home, path: '/' },
    { label: t.about, path: '/about' },
    { label: t.products, path: '/products' },
    { label: t.contact, path: '/contact' },
  ];
  return (
    <header className="topbar">
      <div className="nav container">
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} type="button" aria-label="Open menu" aria-expanded={menuOpen}>
          <Icon name="menu" />
        </button>
        <Logo />
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} role="navigation">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={location.pathname === item.path ? 'nav-page active' : 'nav-page'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="lang-button" onClick={() => setLang(lang === 'mr' ? 'en' : 'mr')} type="button">{t.language}</button>
        </div>
      </div>
      {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </header>
  );
}

function Footer({ lang }) {
  const t = copy[lang];
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>{t.footerText}</p>
        </div>
        <div className="footer-links">
          <Link to="/" className="footer-link">🏠 {t.home}</Link>
          <Link to="/about" className="footer-link">ℹ️ {t.about}</Link>
          <Link to="/products" className="footer-link">🌿 {t.products}</Link>
          <Link to="/contact" className="footer-link">📞 {t.contact}</Link>
        </div>
        <div className="footer-contact">
          <p><strong>Sanket Atish Chaudhari</strong></p>
          <p>Pilkheda, Jalgaon</p>
          <a href="tel:7620183105" className="footer-phone">📞 7620183105</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© 2026 BananaHub. {t.footerRights}</div>
      </div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState('mr');
  return (
    <BrowserRouter>
      <div className="app-shell">
        <NavBar lang={lang} setLang={setLang} />
        <main className="page-main">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} />} />
            <Route path="/products" element={<Products lang={lang} />} />
            <Route path="/products/:id" element={<ProductDetail lang={lang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
          </Routes>
        </main>
        <Footer lang={lang} />
      </div>
    </BrowserRouter>
  );
}
