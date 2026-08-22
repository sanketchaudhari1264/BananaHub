import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Products.css';

const faqCategories = [
  {
    id: 'primary',
    mrTitle: 'प्राथमिक प्रश्न',
    enTitle: 'Primary Questions',
    questions: [
      { id: 'q1', mr: 'रोप किंवा खोड लागवडीनंतर कार्याच्या द्रेंचिंग करावी का?', en: 'Should drenching be done after planting a seedling or rhizome?' },
      { id: 'q2', mr: 'रोप किंवा खोड लागवडीनंतर आपल्या पिकामध्ये CMV, पानांवरील गुच्छा रोग, हुमणीचा प्रादुर्भाव दिसतो का?', en: 'Do you observe CMV, bunch disease, or chafer beetle infestation after planting?' },
      { id: 'q3', mr: 'रोप किंवा खोड लागवडीनंतर किती दिवसांनी खतांचा डोस द्यावा?', en: 'How many days after planting should fertiliser be applied?' },
      { id: 'q4', mr: 'थंडीमध्ये किंवा उन्हाळ्यामध्ये पोगा अडकतो का? त्यावर काय उपाय करावेत?', en: 'Does the shoot get stuck in winter or summer? What remedies?' },
    ],
  },
  {
    id: 'intermediate',
    mrTitle: 'मध्यम स्तरावरील प्रश्न',
    enTitle: 'Intermediate Questions',
    questions: [
      { id: 'q5', mr: 'केळीचे घड व्यवस्थित बनत आहेत का? घडाची साइज योग्य नसल्यास काय करावे?', en: 'Are banana bunches forming properly? What to do if size is inadequate?' },
      { id: 'q6', mr: 'तापमानातील बदलानुसार केळीच्या पिकावर ताण (Stress) येतो का?', en: 'Does temperature change cause stress on banana crops?' },
      { id: 'q7', mr: 'दोन पानांमधील अंतर वाढवायचे असल्यास काय करावे?', en: 'What to do to increase the distance between two leaves?' },
      { id: 'q8', mr: 'पाचव्या ते सहाव्या महिन्यानंतर निसवण येण्याच्या वेळी कोणती खते द्यावीत?', en: 'Which fertilisers during flowering from 5th–6th month onwards?' },
      { id: 'q9', mr: 'निसवण एकसमान होण्यासाठी कोणती खते द्यावीत?', en: 'Which fertilisers for uniform flowering?' },
      { id: 'q10', mr: 'निसवणीनंतर कोणती फवारणी करावी?', en: 'Which sprays after flowering?' },
      { id: 'q11', mr: 'Export Quality ची केळी मिळवण्यासाठी कोणत्या Fruit Care Processing कराव्यात?', en: 'What Fruit Care Processing for Export Quality bananas?' },
      { id: 'q12', mr: 'केळीच्या फण्यांची संख्या किती ठेवावी आणि ती कधी नियंत्रित करावी?', en: 'How many banana hands per bunch and when to manage them?' },
      { id: 'q13', mr: 'करपा रोगाच्या नियंत्रणासाठी केळीच्या पिकावर कोणती फवारणी करावी?', en: 'Which spray to control Sigatoka (Karpa) disease?' },
      { id: 'q14', mr: 'CMV रोगाच्या नियंत्रणासाठी कोणत्या फवारण्या किंवा द्रेंचिंग करावे?', en: 'Which sprays or drenching to control CMV disease?' },
      { id: 'q15', mr: 'निसवणीनंतर मालाची चांगली वाढ होण्यासाठी कोणते Fertigation करावे?', en: 'What fertigation after flowering for good fruit development?' },
      { id: 'q16', mr: 'केळीच्या पिकाच्या अवस्थेनुसार पाण्याचे व्यवस्थापन कसे करावे?', en: 'How to manage water according to crop growth stage?' },
    ],
  },
];

const content = {
  mr: {
    eyebrow: 'उत्पादने',
    title: 'केळी शेतीसाठी उत्पादने',
    subtitle: 'तुमच्या प्रश्नांची उत्तरे आणि योग्य उत्पादनांची माहिती एका ठिकाणी.',
    loading: 'उत्पादने लोड होत आहेत...',
    noProducts: 'सध्या कोणतेही उत्पादन उपलब्ध नाही.',
    viewDetails: 'सविस्तर पहा',
    faqTitle: 'शेतकऱ्यांचे वारंवार विचारले जाणारे प्रश्न',
    faqSubtitle: 'खालील प्रश्नावर क्लिक करा — त्याचे उत्तर संबंधित उत्पादनाच्या पेजवर सापडेल.',
    productsTitle: 'उपलब्ध उत्पादने',
    contactCta: 'अधिक माहितीसाठी संपर्क करा →',
  },
  en: {
    eyebrow: 'Products',
    title: 'Products for Banana Farming',
    subtitle: 'Find answers to your questions and the right product information in one place.',
    loading: 'Loading products...',
    noProducts: 'No products available at the moment.',
    viewDetails: 'View Details',
    faqTitle: 'Frequently Asked Questions by Farmers',
    faqSubtitle: 'Click on any question below — the answer is found on the related product page.',
    productsTitle: 'Available Products',
    contactCta: 'Contact us for more information →',
  },
};

export default function Products({ lang }) {
  const t = content[lang];
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openQ, setOpenQ] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((r) => r.json())
      .then((data) => { if (data.success) setProducts(data.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="products-pub-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="pub-faq-section">
        <div className="container">
          <h2 className="pub-section-title">{t.faqTitle}</h2>
          <p className="pub-section-sub">{t.faqSubtitle}</p>
          <div className="pub-faq-list">
            {faqCategories.map((cat) => (
              <div key={cat.id} className="pub-faq-cat">
                <h3 className="pub-faq-cat-title">{lang === 'mr' ? cat.mrTitle : cat.enTitle}</h3>
                {cat.questions.map((q) => (
                  <div key={q.id} className="pub-faq-item">
                    <button
                      type="button"
                      className={`pub-faq-q${openQ === q.id ? ' is-open' : ''}`}
                      onClick={() => setOpenQ(openQ === q.id ? null : q.id)}
                    >
                      <span>{lang === 'mr' ? q.mr : q.en}</span>
                      <span className="pub-faq-icon">{openQ === q.id ? '−' : '+'}</span>
                    </button>
                    {openQ === q.id && (
                      <div className="pub-faq-answer">
                        {products.length > 0 ? (
                          <>
                            <p className="pub-faq-answer-text">{lang === 'mr' ? 'या प्रश्नाचे उत्तर खालील उत्पादनांमध्ये सापडेल:' : 'The answer to this question can be found in the products below:'}</p>
                            <div className="pub-faq-product-links">
                              {products.slice(0, 3).map((p) => (
                                <button key={p._id} type="button" className="pub-faq-product-link" onClick={() => navigate(`/products/${p._id}`)}>🌿 {lang === 'mr' ? p.nameMr : (p.nameEn || p.nameMr)}</button>
                              ))}
                            </div>
                          </>
                        ) : (
                          <p className="pub-faq-answer-text">{lang === 'mr' ? 'या प्रश्नासाठी आमच्याशी थेट संपर्क साधा.' : 'Please contact us directly for this question.'}
                            {' '}<Link to="/contact" className="pub-faq-contact-link">{t.contactCta}</Link>
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pub-products-section">
        <div className="container">
          <h2 className="pub-section-title">{t.productsTitle}</h2>
          {loading ? (
            <div className="pub-loading">{t.loading}</div>
          ) : products.length === 0 ? (
            <div className="pub-empty">
              <p>{t.noProducts}</p>
              <Link to="/contact" className="pub-contact-link">{t.contactCta}</Link>
            </div>
          ) : (
            <div className="pub-product-grid">
              {products.map((p) => (
                <article key={p._id} className="pub-product-card">
                  {p.mainImage ? (
                    <div className="pub-product-img"><img src={p.mainImage} alt={lang === 'mr' ? p.nameMr : p.nameEn} /></div>
                  ) : (
                    <div className="pub-product-img pub-product-img--placeholder">🌿</div>
                  )}
                  <div className="pub-product-body">
                    {p.brand && <span className="pub-product-brand">{p.brand}</span>}
                    <h3>{lang === 'mr' ? p.nameMr : (p.nameEn || p.nameMr)}</h3>
                    <p>{lang === 'mr' ? (p.descriptionMr || '').slice(0, 120) : (p.descriptionEn || p.descriptionMr || '').slice(0, 120)}{(p.descriptionMr || '').length > 120 ? '...' : ''}</p>
                    {p.questions?.length > 0 && (
                      <span className="pub-product-qcount">💬 {p.questions.length} {lang === 'mr' ? 'प्रश्न-उत्तरे' : 'Q&As'}</span>
                    )}
                    <Link to={`/products/${p._id}`} className="pub-product-btn">{t.viewDetails} →</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
