import io

app_css = r"""
/* ===== ROUTER NAV ===== */
.nav-page { display: inline-block; border: 0; background: transparent; color: #e1ecd9; font-size: 13px; font-weight: 700; cursor: pointer; padding: 4px 0; text-decoration: none; transition: color .18s; }
.nav-page:hover { color: #e9d46a; }
.nav-page.active { color: #e2c657; border-bottom: 2px solid #e2c657; }
.nav-overlay { position: fixed; inset: 0; z-index: 40; background: rgba(0,0,0,.35); }
/* ===== FOOTER ===== */
.site-footer { background: #0d2e16; color: #c5d9b8; padding: 44px 0 0; margin-top: 60px; }
.footer-inner { display: grid; grid-template-columns: 1.6fr 1fr 1fr; gap: 40px; padding-bottom: 32px; }
.footer-brand p { margin: 10px 0 0; color: #8aad77; font-size: 13px; line-height: 1.7; max-width: 320px; }
.footer-links { display: flex; flex-direction: column; gap: 12px; }
.footer-link { color: #9fc48a; font-size: 13px; font-weight: 600; text-decoration: none; transition: color .18s; }
.footer-link:hover { color: #e2c657; }
.footer-contact p { margin: 0 0 6px; font-size: 13px; }
.footer-phone { color: #e2c657; font-size: 14px; font-weight: 700; text-decoration: none; }
.footer-bottom { border-top: 1px solid #1e4a28; padding: 14px 0; font-size: 12px; color: #6a8a60; }
/* ===== PAGE WRAPPER ===== */
.page-main { min-height: calc(100vh - 74px); }
/* ===== PAGE HERO (mini) ===== */
.page-hero { background: linear-gradient(120deg, #0d351d, #1b5a30 55%, #154525); color: #fff; padding: 48px 0 44px; }
.page-hero__eyebrow { display: inline-block; color: #bddd81; font-size: 11px; font-weight: 700; letter-spacing: 1.3px; text-transform: uppercase; margin-bottom: 12px; }
.page-hero h1 { margin: 0 0 12px; font-family: 'Playfair Display', serif; font-size: clamp(32px, 4vw, 52px); letter-spacing: -1.5px; line-height: 1.15; }
.page-hero p { margin: 0; color: #d8ecd3; font-size: 16px; line-height: 1.7; max-width: 640px; }
/* ===== MOBILE ===== */
@media (max-width: 760px) {
  .nav-links { display: none; flex-direction: column; position: fixed; top: 74px; left: 0; right: 0; background: #123f22; padding: 20px 24px 28px; gap: 18px; z-index: 50; box-shadow: 0 12px 28px #00000044; }
  .nav-links.open { display: flex; }
  .mobile-menu { display: flex; }
  .footer-inner { grid-template-columns: 1fr; gap: 28px; }
}
"""

home_css = r"""
.receipt-view-btn { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; padding: 7px 14px; border: 0; border-radius: 999px; background: #2d6b38; color: #fff; font-size: 11px; font-weight: 700; cursor: pointer; transition: background .18s; }
.receipt-view-btn:hover { background: #1e4f28; }
.receipt-modal { position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.78); display: grid; place-items: center; padding: 20px; animation: rise-in .2s ease-out; }
.receipt-modal__box { position: relative; max-width: 780px; width: 100%; background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 24px 60px #00000066; }
.receipt-modal__box img { width: 100%; display: block; }
.receipt-modal__close { position: absolute; top: 12px; right: 12px; width: 36px; height: 36px; border: 0; border-radius: 50%; background: #183d23; color: #fff; font-size: 16px; cursor: pointer; display: grid; place-items: center; }
"""

with io.open(r"c:\Users\acer\Desktop\BananaHub\Frontend\src\App.css", "a", encoding="utf-8") as f:
    f.write("\n" + app_css.strip() + "\n")

with io.open(r"c:\Users\acer\Desktop\BananaHub\Frontend\src\pages\home\Home.css", "a", encoding="utf-8") as f:
    f.write("\n" + home_css.strip() + "\n")
