import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddProduct.css';

const API = 'http://localhost:5000/api/products';

function AddProduct() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    nameMr: '',
    nameEn: '',
    brand: '',
    category: 'खत',
    descriptionMr: '',
    descriptionEn: '',
    whyItHappensMr: '',
    whyItHappensEn: '',
    howToControlMr: '',
    howToControlEn: '',
    displayOrder: '',
    isActive: true,
    showOnHomepage: false,
  });

  const [mainImagePreview, setMainImagePreview] = useState(null);
  const [mainImageBase64, setMainImageBase64] = useState('');
  const [questions, setQuestions] = useState([{ questionMr: '', questionEn: '', answerMr: '', answerEn: '' }]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleMainImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setMainImageBase64(ev.target.result);
      setMainImagePreview(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const addQuestion = () => setQuestions((prev) => [...prev, { questionMr: '', questionEn: '', answerMr: '', answerEn: '' }]);
  const removeQuestion = (i) => setQuestions((prev) => prev.filter((_, idx) => idx !== i));
  const updateQuestion = (i, field, value) => setQuestions((prev) => prev.map((q, idx) => idx === i ? { ...q, [field]: value } : q));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const token = localStorage.getItem('adminToken');
      const payload = {
        ...formData,
        mainImage: mainImageBase64,
        questions: questions.filter((q) => q.questionMr.trim()),
        displayOrder: formData.displayOrder ? Number(formData.displayOrder) : 0,
      };
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) navigate('/products');
      else setError(data.message || 'Failed to add product');
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-header">
        <div>
          <h1>Add Product</h1>
          <p>Add a new product with full Q&A guidance for BananaHub</p>
        </div>
      </div>

      {error && <div className="product-error">{error}</div>}

      <form className="product-form" onSubmit={handleSubmit}>
        {/* BASIC INFO */}
        <section className="product-form-section">
          <div className="section-heading"><h2>Product Information</h2><p>Product name and brand details.</p></div>
          <div className="product-form-row">
            <div className="product-form-group">
              <label htmlFor="nameMr">उत्पादनाचे नाव (मराठी) *</label>
              <input id="nameMr" name="nameMr" type="text" placeholder="उदा. केळी पिकासाठी विशेष खत" value={formData.nameMr} onChange={handleChange} required />
            </div>
            <div className="product-form-group">
              <label htmlFor="nameEn">Product Name (English)</label>
              <input id="nameEn" name="nameEn" type="text" placeholder="e.g. Special Fertiliser for Banana" value={formData.nameEn} onChange={handleChange} />
            </div>
          </div>
          <div className="product-form-row">
            <div className="product-form-group">
              <label htmlFor="brand">Brand Name</label>
              <input id="brand" name="brand" type="text" placeholder="e.g. UPL, Tata, IFFCO" value={formData.brand} onChange={handleChange} />
            </div>
            <div className="product-form-group">
              <label htmlFor="category">Category</label>
              <select id="category" name="category" value={formData.category} onChange={handleChange}>
                <option value="खत">खत (Fertiliser)</option>
                <option value="कीटकनाशक">कीटकनाशक (Pesticide)</option>
                <option value="बुरशीनाशक">बुरशीनाशक (Fungicide)</option>
                <option value="वाढ नियंत्रक">वाढ नियंत्रक (Growth Regulator)</option>
                <option value="इतर">इतर (Other)</option>
              </select>
            </div>
          </div>
        </section>

        {/* MAIN IMAGE */}
        <section className="product-form-section">
          <div className="section-heading"><h2>Product Image</h2><p>Upload the main product image.</p></div>
          <label htmlFor="mainImageFile" className="image-upload-box">
            {mainImagePreview ? <img src={mainImagePreview} alt="Preview" className="image-preview" /> : <><span className="upload-icon">+</span><strong>Upload Image</strong><span>JPG, PNG or WEBP</span></>}
          </label>
          <input id="mainImageFile" type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleMainImage} />
        </section>

        {/* DESCRIPTION */}
        <section className="product-form-section">
          <div className="section-heading"><h2>Description</h2><p>Product description in both languages.</p></div>
          <div className="product-form-group">
            <label htmlFor="descriptionMr">उत्पादनाची माहिती (मराठी)</label>
            <textarea id="descriptionMr" name="descriptionMr" rows={4} placeholder="उत्पादनाबद्दल सविस्तर माहिती..." value={formData.descriptionMr} onChange={handleChange} />
          </div>
          <div className="product-form-group">
            <label htmlFor="descriptionEn">Product Description (English)</label>
            <textarea id="descriptionEn" name="descriptionEn" rows={4} placeholder="Detailed product information..." value={formData.descriptionEn} onChange={handleChange} />
          </div>
        </section>

        {/* WHY IT HAPPENS */}
        <section className="product-form-section">
          <div className="section-heading"><h2>Why It Happens</h2><p>Explain the root cause / why farmers face this problem.</p></div>
          <div className="product-form-group">
            <label htmlFor="whyItHappensMr">हे का होते? (मराठी)</label>
            <textarea id="whyItHappensMr" name="whyItHappensMr" rows={4} placeholder="कारण आणि मूळ समस्या..." value={formData.whyItHappensMr} onChange={handleChange} />
          </div>
          <div className="product-form-group">
            <label htmlFor="whyItHappensEn">Why It Happens (English)</label>
            <textarea id="whyItHappensEn" name="whyItHappensEn" rows={4} placeholder="Root cause explanation..." value={formData.whyItHappensEn} onChange={handleChange} />
          </div>
        </section>

        {/* HOW TO CONTROL */}
        <section className="product-form-section">
          <div className="section-heading"><h2>How to Control</h2><p>Explain the solution and how this product helps.</p></div>
          <div className="product-form-group">
            <label htmlFor="howToControlMr">नियंत्रण कसे करावे? (मराठी)</label>
            <textarea id="howToControlMr" name="howToControlMr" rows={4} placeholder="उपाय आणि वापरण्याची पद्धत..." value={formData.howToControlMr} onChange={handleChange} />
          </div>
          <div className="product-form-group">
            <label htmlFor="howToControlEn">How to Control (English)</label>
            <textarea id="howToControlEn" name="howToControlEn" rows={4} placeholder="Solution and usage method..." value={formData.howToControlEn} onChange={handleChange} />
          </div>
        </section>

        {/* Q&A */}
        <section className="product-form-section">
          <div className="section-heading">
            <h2>Questions & Answers</h2>
            <p>Add Q&A pairs that farmers commonly ask about this product.</p>
          </div>
          {questions.map((q, i) => (
            <div key={i} className="qa-block">
              <div className="qa-block-header">
                <span className="qa-index">Q{i + 1}</span>
                {questions.length > 1 && <button type="button" className="qa-remove" onClick={() => removeQuestion(i)}>✕ Remove</button>}
              </div>
              <div className="product-form-row">
                <div className="product-form-group">
                  <label>प्रश्न (मराठी) *</label>
                  <input type="text" placeholder="मराठीत प्रश्न लिहा..." value={q.questionMr} onChange={(e) => updateQuestion(i, 'questionMr', e.target.value)} required />
                </div>
                <div className="product-form-group">
                  <label>Question (English)</label>
                  <input type="text" placeholder="Write question in English..." value={q.questionEn} onChange={(e) => updateQuestion(i, 'questionEn', e.target.value)} />
                </div>
              </div>
              <div className="product-form-row">
                <div className="product-form-group">
                  <label>उत्तर (मराठी) *</label>
                  <textarea rows={3} placeholder="मराठीत उत्तर लिहा..." value={q.answerMr} onChange={(e) => updateQuestion(i, 'answerMr', e.target.value)} required />
                </div>
                <div className="product-form-group">
                  <label>Answer (English)</label>
                  <textarea rows={3} placeholder="Write answer in English..." value={q.answerEn} onChange={(e) => updateQuestion(i, 'answerEn', e.target.value)} />
                </div>
              </div>
            </div>
          ))}
          <button type="button" className="qa-add-btn" onClick={addQuestion}>+ Add Another Q&A</button>
        </section>

        {/* SETTINGS */}
        <section className="product-form-section">
          <div className="section-heading"><h2>Settings</h2><p>Control visibility and display order.</p></div>
          <div className="product-form-row">
            <div className="product-form-group">
              <label htmlFor="displayOrder">Display Order</label>
              <input id="displayOrder" name="displayOrder" type="number" min="0" placeholder="0" value={formData.displayOrder} onChange={handleChange} />
            </div>
            <div className="product-form-group">
              <label>Visibility</label>
              <div style={{display:'flex',flexDirection:'column',gap:10,marginTop:8}}>
                <label className="checkbox-row"><input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} /><span>Product Active (visible on public site)</span></label>
                <label className="checkbox-row"><input type="checkbox" name="showOnHomepage" checked={formData.showOnHomepage} onChange={handleChange} /><span>Show on Homepage</span></label>
              </div>
            </div>
          </div>
        </section>

        <div className="product-form-actions">
          <button type="submit" className="save-product-button" disabled={saving}>{saving ? 'Saving...' : 'Add Product'}</button>
          <button type="button" className="cancel-product-button" onClick={() => navigate('/products')}>Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct;