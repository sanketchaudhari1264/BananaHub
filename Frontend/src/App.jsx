import { useState } from "react";
import "./App.css";
import Icon from "./components/common/Icon";
import Logo from "./components/common/Logo";
import Home from "./pages/home/Home";

const copy = {
  mr: {
    home: "मुख्यपृष्ठ", about: "आमच्याबद्दल", products: "उत्पादने", contact: "संपर्क", language: "English",
    footerText: "केळी उत्पादकांसाठी रोजचे बाजारभाव आणि उपयुक्त माहिती.",
  },
  en: {
    home: "Home", about: "About", products: "Product", contact: "Contact", language: "मराठी",
    footerText: "Daily banana market rates and useful information for farmers.",
  },
};

export default function App() {
  const [lang, setLang] = useState("mr");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang];
  const pageNav = [t.home, t.about, t.products, t.contact];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="nav container">
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} type="button" aria-label="Open menu"><Icon name="menu" /></button>
          <Logo />
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {pageNav.map((item) => <button key={item} className="nav-page" type="button">{item}</button>)}
          </nav>
          <div className="nav-actions">
            <button className="lang-button" onClick={() => setLang(lang === "mr" ? "en" : "mr")} type="button">{t.language}</button>
          </div>
        </div>
      </header>
      <Home lang={lang} />
      <footer><div className="container footer-inner"><Logo /><p>{t.footerText}</p><span>© 2026 BananaHub</span></div></footer>
    </div>
  );
}
