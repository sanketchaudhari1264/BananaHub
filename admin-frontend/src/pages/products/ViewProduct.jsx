import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ViewProduct.css';

function ViewProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then((r) => r.json())
      .then((d) => { if (d.success) setProduct(d.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="vp-loading">Loading...</div>;
  if (!product) return <div className="vp-loading">Product not found.</div>;

  return (
    <div className="view-product-page">
      <div className="vp-header">
        <button type="button" className="vp-back" onClick={() => navigate('/products')}>← Back to Products</button>
        <button type="button" className="vp-edit-btn" onClick={() => navigate(`/products/edit/${id}`)}>✏️ Edit Product</button>
      </div>

      <div className="vp-card">
        <div className="vp-top">
          {product.mainImage && <img src={product.mainImage} alt={product.nameMr} className="vp-main-img" />}
          <div className="vp-meta">
            {product.brand && <span className="vp-brand">{product.brand}</span>}
            <h1>{product.nameMr}</h1>
            {product.nameEn && <p className="vp-name-en">{product.nameEn}</p>}
            <div className="vp-badges">
              <span className="vp-badge">{product.category}</span>
              <span className={`vp-badge ${product.isActive ? 'vp-badge--active' : 'vp-badge--inactive'}`}>{product.isActive ? '● Active' : '○ Inactive'}</span>
              {product.showOnHomepage && <span className="vp-badge vp-badge--home">🏠 Homepage</span>}
            </div>
          </div>
        </div>
      </div>

      {(product.descriptionMr || product.descriptionEn) && (
        <div className="vp-section">
          <h2>Description</h2>
          {product.descriptionMr && <div className="vp-lang-block"><span>मराठी</span><p>{product.descriptionMr}</p></div>}
          {product.descriptionEn && <div className="vp-lang-block"><span>English</span><p>{product.descriptionEn}</p></div>}
        </div>
      )}

      {(product.whyItHappensMr || product.whyItHappensEn) && (
        <div className="vp-section vp-section--why">
          <h2>❓ Why It Happens</h2>
          {product.whyItHappensMr && <div className="vp-lang-block"><span>मराठी</span><p>{product.whyItHappensMr}</p></div>}
          {product.whyItHappensEn && <div className="vp-lang-block"><span>English</span><p>{product.whyItHappensEn}</p></div>}
        </div>
      )}

      {(product.howToControlMr || product.howToControlEn) && (
        <div className="vp-section vp-section--how">
          <h2>✅ How to Control</h2>
          {product.howToControlMr && <div className="vp-lang-block"><span>मराठी</span><p>{product.howToControlMr}</p></div>}
          {product.howToControlEn && <div className="vp-lang-block"><span>English</span><p>{product.howToControlEn}</p></div>}
        </div>
      )}

      {product.questions?.length > 0 && (
        <div className="vp-section">
          <h2>💬 Questions & Answers ({product.questions.length})</h2>
          {product.questions.map((q, i) => (
            <div key={i} className="vp-qa-item">
              <div className="vp-qa-q"><span className="vp-qa-num">Q{i + 1}</span><div><p><strong>मराठी:</strong> {q.questionMr}</p>{q.questionEn && <p><strong>English:</strong> {q.questionEn}</p>}</div></div>
              <div className="vp-qa-a"><span className="vp-qa-a-label">A</span><div><p><strong>मराठी:</strong> {q.answerMr}</p>{q.answerEn && <p><strong>English:</strong> {q.answerEn}</p>}</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewProduct;