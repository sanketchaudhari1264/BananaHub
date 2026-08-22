import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import bananaVideo from '../../assets/images/bananavideo.mp4';
import bananaVideoTwo from '../../assets/images/bananavideo2.mp4';
import marketReceipt from '../../assets/images/receipt.png';

const heroVideos = [bananaVideo, bananaVideoTwo];

const faqCategories = [
  {
    id: 'primary',
    mrTitle: 'प्राथमिक प्रश्न',
    enTitle: 'Primary Questions',
    questions: [
      { id: 'q1', mr: 'रोप किंवा खोड लागवडीनंतर कार्याच्या द्रेंचिंग करावी का?', en: 'Should drenching be done after planting a seedling or rhizome?' },
      { id: 'q2', mr: 'रोप किंवा खोड लागवडीनंतर आपल्या पिकामध्ये खालील रोग दिसतात का? दिसल्यास त्यावर कोणते उपाय करावेत? उदा. CMV, पानांवरील गुच्छा रोग, हुमणीचा प्रादुर्भाव.', en: 'Do you observe diseases like CMV, bunch disease on leaves, or chafer beetle infestation after planting? What remedies should be taken?' },
      { id: 'q3', mr: 'रोप किंवा खोड लागवडीनंतर किती दिवसांनी खतांचा डोस द्यावा?', en: 'How many days after planting a seedling or rhizome should fertiliser be applied?' },
      { id: 'q4', mr: 'थंडीमध्ये किंवा उन्हाळ्यामध्ये झाडातील पानांची अंतरे कमी होतात का किंवा पोगा अडकतो का? त्यावर कोणते उपाय करावेत?', en: 'Do leaf internodes shorten or does the shoot get stuck in winter or summer? What remedies should be applied?' },
    ],
  },
  {
    id: 'intermediate',
    mrTitle: 'मध्यम स्तरावरील प्रश्न',
    enTitle: 'Intermediate Questions',
    questions: [
      { id: 'q5', mr: 'केळीचे घड व्यवस्थित बनत आहेत का? तसेच घडाची साइज योग्य आहे का? साइज योग्य नसल्यास त्यावर कोणते उपाय करावेत?', en: 'Are banana bunches forming properly and are they the right size? What remedies if not?' },
      { id: 'q6', mr: 'तापमानातील बदलानुसार केळीच्या पिकावर ताण (Stress) येतो का?', en: 'Does temperature change cause stress on the banana crop?' },
      { id: 'q7', mr: 'दोन पानांमधील अंतर वाढवायचे असल्यास काय करावे?', en: 'What should be done to increase the distance between two leaves?' },
      { id: 'q8', mr: 'पाचव्या ते सहाव्या महिन्यानंतर निसवण (निसवा) येण्याच्या वेळी कोणती खते द्यावीत?', en: 'Which fertilisers should be given during flowering (nisawan) from the 5th–6th month onwards?' },
      { id: 'q9', mr: 'निसवण एकसमान होण्यासाठी कोणती खते द्यावीत?', en: 'Which fertilisers should be given for uniform flowering?' },
      { id: 'q10', mr: 'निसवणीनंतर कोणती फवारणी करावी?', en: 'Which sprays should be done after flowering?' },
      { id: 'q11', mr: 'Export Quality ची केळी मिळवण्यासाठी कोणत्या Fruit Care Processing कराव्यात?', en: 'What Fruit Care Processing is needed to achieve Export Quality bananas?' },
      { id: 'q12', mr: 'केळीच्या फण्यांची संख्या किती ठेवावी आणि ती कधी नियंत्रित/मेंटेन करावी?', en: 'How many banana hands should be kept on a bunch, and when should they be managed?' },
      { id: 'q13', mr: 'करपा रोगाच्या नियंत्रणासाठी केळीच्या पिकावर कोणती फवारणी करावी?', en: 'Which spray should be done on the banana crop to control Sigatoka (Karpa) disease?' },
      { id: 'q14', mr: 'CMV रोगाच्या नियंत्रणासाठी कोणत्या फवारण्या किंवा द्रेंचिंग करावे?', en: 'Which sprays or drenching should be done to control CMV disease?' },
      { id: 'q15', mr: 'निसवणीनंतर मालाची चांगली वाढ होण्यासाठी कोणते Fertigation करावे?', en: 'What fertigation should be done after flowering for good fruit development?' },
      { id: 'q16', mr: 'केळीच्या पिकाच्या अवस्थेनुसार पाण्याचे व्यवस्थापन कसे करावे?', en: 'How should water management be done according to the growth stage of the banana crop?' },
    ],
  },
];

const content = {
  mr: {
    eyebrow: 'केळी उत्पादकांचा विश्वासू साथी',
    title: 'योग्य भावाची माहिती, योग्य वेळी.',
    description: 'बनानाहब तुम्हाला दररोजचा केळी बाजारभाव, आवक आणि विक्रीची माहिती एका ठिकाणी देते. योग्य निर्णय घ्या आणि आपल्या मेहनतीला योग्य दर मिळवा.',
    explore: 'आजचा बाजारभाव पहा',
    purpose: 'बनानाहब्स का?',
    purposeText: 'कारण पारदर्शकता हीच प्रगती आहे. आम्ही केळी उत्पादक शेतकऱ्यांना व्यापारासाठी खरी ताकद देतो आणि खत-अवजारे कंपन्यांना थेट त्यांच्या हक्काच्या ग्राहकांपर्यंत (शेतकऱ्यांपर्यंत) पोहोचण्याचे सर्वात मोठे व्यासपीठ देतो!',
    ticker: 'थेट बऱ्हाणपूर बाजार भाव, डिजिटल पावत्या आणि केळी पिकासाठी सर्वोत्तम खत ब्रँड्सची माहिती एकाच ठिकाणी मिळवा!',
    tickerBrand: 'तुम्ही खते, कीटकनाशके किंवा केळी शेतीशी संबंधित अवजारे बनवणारे ब्रँड आहात का? तुमच्या उत्पादनांची थेट हजारो केळी उत्पादक शेतकऱ्यांपर्यंत जाहिरात करण्यासाठी आजच BananaHub वर आमच्याशी संपर्क साधा!',
    rateLabel: 'आजचा बाजारभाव',
    market: 'बुरहानपूर बाजार समिती',
    updated: '11 ऑगस्ट 2026 रोजी अद्ययावत',
    min: 'किमान भाव',
    max: 'कमाल भाव',
    current: 'चालू भाव',
    per: '₹ / क्विंटल',
    vehiclesIn: 'गाडी आवक',
    vehiclesSold: 'गाडी विक्री',
    yesterday: 'कालचा भाव',
    difference: 'आजचा बदल',
    rateNote: 'हा भाव बाजार समितीच्या रोजच्या पावतीवर आधारित आहे.',
    receiptLabel: 'बाजार पावती',
    receiptText: 'आजच्या बाजारभावाचा मूळ पुरावा — पावती पाहण्यासाठी क्लिक करा',
    viewReceipt: 'पावती पाहा',
    faqLabel: 'शेतकऱ्यांचे प्रश्न',
    faqCta: 'उत्तरे व उत्पादने पहा',
  },
  en: {
    eyebrow: 'A trusted partner for banana farmers',
    title: 'The right market rate, at the right time.',
    description: 'BananaHub brings daily banana prices, arrivals and sales information together in one simple place—so you can make confident decisions and earn a fair value for your hard work.',
    explore: "View today's rate",
    purpose: 'Why BananaHubs?',
    purposeText: 'Because transparency is progress. We give banana farmers real strength for trade, while providing fertiliser and equipment companies the largest platform to reach their rightful customers—farmers—directly.',
    ticker: 'Get live Burhanpur market rates, digital receipts, and information about the best fertiliser brands for banana crops in one place!',
    tickerBrand: 'Do you make fertilisers, pesticides, or equipment related to banana farming? Contact BananaHub today to advertise your products directly to thousands of banana farmers!',
    rateLabel: "Today's market rate",
    market: 'Burhanpur Market Committee',
    updated: 'Updated on 11 August 2026',
    min: 'Minimum rate',
    max: 'Maximum rate',
    current: 'Current rate',
    per: '₹ / quintal',
    vehiclesIn: 'Vehicle arrivals',
    vehiclesSold: 'Vehicles sold',
    yesterday: "Yesterday's rate",
    difference: "Today's change",
    rateNote: 'Rates are based on the daily market-committee receipt.',
    receiptLabel: 'Market receipt',
    receiptText: 'Original proof of today\'s market rate — click to view',
    viewReceipt: 'View Receipt',
    faqLabel: "Farmers' Questions",
    faqCta: 'See answers & products',
  },
};

export default function Home({ lang }) {
  const navigate = useNavigate();
  const [marketData, setMarketData] = useState(null);
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(null);
  const [receiptOpen, setReceiptOpen] = useState(false);
  const t = content[lang];

  const toggleQuestion = (id) => setOpenQuestion((c) => (c === id ? null : id));

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/market');
        const result = await response.json();
        if (result.success && result.data.length > 0) setMarketData(result.data[0]);
      } catch (error) {
        console.error('Failed to fetch market data:', error);
      }
    };
    fetchMarketData();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setHeroVideoIndex((c) => (c + 1) % heroVideos.length), 9000);
    return () => window.clearInterval(timer);
  }, []);

  const receiptSrc = marketData?.receiptImage || marketReceipt;

  return (
    <main className="home-page">
      <section className="home-hero">
        {heroVideos.map((video, index) => (
          <video key={video} className={index === heroVideoIndex ? 'hero-video is-active' : 'hero-video'} autoPlay muted loop playsInline aria-hidden="true">
            <source src={video} type="video/mp4" />
          </video>
        ))}
        <div className="container home-hero__content">
          <div className="home-hero__copy">
            <span className="home-hero__eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.description}</p>
            <a className="home-hero__button" href="#today-rate">{t.explore} <span aria-hidden="true">↓</span></a>
          </div>
          <div className="home-hero__message">
            <span>●</span>
            <p>{t.purpose}</p>
            <b>{t.purposeText}</b>
          </div>
        </div>
      </section>

      <section className="information-ticker" aria-label={t.ticker}>
        <div className="information-ticker__track">
          <div className="information-ticker__message"><span>●</span>{t.ticker}<b>✦</b>{t.tickerBrand}</div>
          <div className="information-ticker__message" aria-hidden="true"><span>●</span>{t.ticker}<b>✦</b>{t.tickerBrand}</div>
        </div>
      </section>

      <section className="rate-section" id="today-rate">
        <div className="container rate-section__grid">
          <article className="rate-card">
            <div className="rate-card__head">
              <div>
                <span className="home-intro__label">{t.rateLabel}</span>
                <h2>{t.market}</h2>
              </div>
              <span className="rate-card__live">● {t.updated}</span>
            </div>
            <div className="rate-card__prices">
              <div><span>{t.min}</span><b>₹{marketData ? marketData.minPrice : 0}</b><small>{t.per}</small></div>
              <div className="rate-card__prices--featured"><span>{t.current}</span><b>₹{marketData ? marketData.currentPrice : 0}</b><small>{t.per}</small></div>
              <div><span>{t.max}</span><b>₹{marketData ? marketData.maxPrice : 0}</b><small>{t.per}</small></div>
            </div>
            <div className="rate-card__details">
              <div><span>{t.vehiclesIn}</span><b>{marketData ? marketData.vehiclesIn : 0}</b></div>
              <div><span>{t.vehiclesSold}</span><b>{marketData ? marketData.vehiclesSold : 0}</b></div>
              <div><span>{t.yesterday}</span><b>₹{marketData ? marketData.yesterdayMinPrice : 0} / ₹{marketData ? marketData.yesterdayMaxPrice : 0} / ₹{marketData ? marketData.yesterdayCurrentPrice : 0}</b></div>
              <div><span>{t.difference}</span><b className="rate-change">{marketData ? marketData.todayChange : '0'}</b></div>
            </div>
            <p className="rate-card__note">{t.rateNote}</p>
            <div className="rate-card__receipt">
              <div>
                <span>{t.receiptLabel}</span>
                <b>{t.receiptText}</b>
                <button type="button" className="receipt-view-btn" onClick={() => setReceiptOpen(true)}>{t.viewReceipt} ↗</button>
              </div>
              <img src={receiptSrc} alt={t.receiptLabel} onClick={() => setReceiptOpen(true)} style={{cursor:'pointer'}} />
            </div>
          </article>

          <aside className="faq-panel" aria-label={t.faqLabel}>
            <div className="faq-panel__header">
              <span className="faq-panel__label">🌿 {t.faqLabel}</span>
            </div>
            <div className="faq-panel__body">
              {faqCategories.map((category) => (
                <div key={category.id} className="faq-category">
                  <h3 className="faq-category__title">{lang === 'mr' ? category.mrTitle : category.enTitle}</h3>
                  <ul className="faq-list">
                    {category.questions.map((q) => (
                      <li key={q.id} className="faq-item">
                        <button type="button" className={`faq-item__question${openQuestion === q.id ? ' is-open' : ''}`} onClick={() => toggleQuestion(q.id)} aria-expanded={openQuestion === q.id}>
                          <span>{lang === 'mr' ? q.mr : q.en}</span>
                          <span className="faq-item__icon" aria-hidden="true">{openQuestion === q.id ? '−' : '+'}</span>
                        </button>
                        {openQuestion === q.id && (
                          <div className="faq-item__answer">
                            <button type="button" className="faq-item__cta" onClick={() => navigate('/products')}>{t.faqCta} →</button>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {receiptOpen && (
        <div className="receipt-modal" role="dialog" aria-modal="true" onClick={() => setReceiptOpen(false)}>
          <div className="receipt-modal__box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="receipt-modal__close" onClick={() => setReceiptOpen(false)} aria-label="Close">✕</button>
            <img src={receiptSrc} alt={t.receiptLabel} />
          </div>
        </div>
      )}
    </main>
  );
}
