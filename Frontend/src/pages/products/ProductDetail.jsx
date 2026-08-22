import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './ProductDetail.css';

const content = {
  mr: {
    back: '← मागे जा',
    loading: 'उत्पादन लोड होत आहे...',
    notFound: 'उत्पादन सापडले नाही.',
    description: 'उत्पादनाची माहिती',
    why: 'हे का होते? (कारण)',
    how: 'नियंत्रण कसे करावे?',
    qa: 'प्रश्न व उत्तरे',
    q: 'प्र.',
    a: 'उ.',
    contact: 'अधिक माहितीसाठी संपर्क करा',
    contactBtn: 'संपर्क करा →',
  },
  en: {
    back: '← Go Back',
    loading: 'Loading product...',
    notFound: 'Product not found.',
    description: 'Product Information',
    why: 'Why does this happen?',
    how: 'How to control it?',
    qa: 'Questions & Answers',
    q: 'Q.',
    a: 'A.',
    contact: 'Contact us for more information',
    contactBtn: 'Contact Us →',
  },
};

export default function ProductDetail({ lang }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = content[lang];
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [openQ, setOpenQ] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => { if (data.success) setProduct(data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pd-loading">{t.loading}</div>;
  if (!product) return <div className="pd-loading">{t.notFound} <Link to="/products">{t.back}</Link></div>;

  const allImages = [product.mainImage, ...(product.images || [])].filter(Boolean);
  const name = lang === 'mr' ? product.nameMr : (product.nameEn || product.nameMr);
  const desc = lang === 'mr' ? product.descriptionMr : (product.descriptionEn || product.descriptionMr);
  const why = lang === 'mr' ? product.whyItHappensMr : (product.whyItHappensEn || product.whyItHappensMr);
  const how = lang === 'mr' ? product.howToControlMr : (product.howToControlEn || product.howToControlMr);

  return (
    <div className="pd-page">
      <div className="container">
        <button type="button" className="pd-back" onClick={() => navigate(-1)}>{t.back}</button>
        <div className="pd-grid">
          <div className="pd-images">
            <div className="pd-main-img">
              {allImages.length > 0 ? <img src={allImages[activeImg]} alt={name} /> : <div className="pd-img-placeholder">🌿</div>}
            </div>
            {allImages.length > 1 && (
              <div className="pd-thumbnails">
                {allImages.map((img, i) => (
                  <button key={i} type="button" className={`pd-thumb${activeImg === i ? ' active' : ''}`} onClick={() => setActiveImg(i)}>
                    <img src={img} alt={`${name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd-info">
            {product.brand && <span className="pd-brand">{product.brand}</span>}
            <h1>{name}</h1>
            {product.category && <span className="pd-category">{product.category}</span>}

            {desc && (
              <div className="pd-section">
                <h2>{t.description}</h2>
                <p>{desc}</p>
              </div>
            )}

            {why && (
              <div className="pd-section pd-section--why">
                <h2>❓ {t.why}</h2>
                <p>{why}</p>
              </div>
            )}

            {how && (
              <div className="pd-section pd-section--how">
                <h2>✅ {t.how}</h2>
                <p>{how}</p>
              </div>
            )}
          </div>
        </div>

        {product.questions?.length > 0 && (
          <div className="pd-qa-section">
            <h2>💬 {t.qa}</h2>
            <div className="pd-qa-list">
              {product.questions.map((q, i) => (
                <div key={i} className="pd-qa-item">
                  <button type="button" className={`pd-qa-q${openQ === i ? ' is-open' : ''}`} onClick={() => setOpenQ(openQ === i ? null : i)}>
                    <span><strong>{t.q}</strong> {lang === 'mr' ? q.questionMr : (q.questionEn || q.questionMr)}</span>
                    <span className="pd-qa-icon">{openQ === i ? '−' : '+'}</span>
                  </button>
                  {openQ === i && (
                    <div className="pd-qa-answer">
                      <strong>{t.a}</strong> {lang === 'mr' ? q.answerMr : (q.answerEn || q.answerMr)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pd-cta">
          <p>{t.contact}</p>
          <Link to="/contact" className="pd-cta-btn">{t.contactBtn}</Link>
        </div>
      </div>
    </div>
  );
}
