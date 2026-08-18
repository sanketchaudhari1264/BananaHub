import { useEffect, useState } from "react";
import "./Home.css";
import mingleImage from "../../assets/images/mingle.png";
import passionImage from "../../assets/images/product2.png";
import bananaVideo from "../../assets/images/bananavideo.mp4";
import bananaVideoTwo from "../../assets/images/bananavideo2.mp4";
import marketReceipt from "../../assets/images/receipt.png";

const heroVideos = [bananaVideo, bananaVideoTwo];

// Add new fertilizer products here whenever you upload their images.
// Example: { id: "fertilizer-2", image: fertilizerTwoImage, mrName: "खताचे नाव", enName: "Fertilizer name", mrUse: "वापराची माहिती", enUse: "Usage information" }
// The slider and its navigation update automatically from this list.
const fertilizerProducts = [
  {
    id: "fertilizer-mingle",
    image: mingleImage,
    mrName: "मिंगल खत",
    enName: "Mingle Fertilizer",
    mrUse: "केळी पिकाच्या वाढीसाठी आणि पोषणासाठी उपयुक्त.",
    enUse: "Useful for banana crop growth and nutrition.",
  },
  {
    id: "fertilizer-1",
    image: passionImage,
    mrName: "केळी पिकासाठी पोषण खत",
    enName: "Banana Crop Nutrition Fertilizer",
    mrUse: "केळी पिकाच्या निरोगी वाढीसाठी आणि आवश्यक पोषणासाठी उपयुक्त.",
    enUse: "Useful for healthy banana crop growth and essential nutrition.",
  },
];

const content = {
  mr: {
    eyebrow: "केळी उत्पादकांचा विश्वासू साथी",
    title: "योग्य भावाची माहिती, योग्य वेळी.",
    description:
      "बनानाहब तुम्हाला दररोजचा केळी बाजारभाव, आवक आणि विक्रीची माहिती एका ठिकाणी देते. योग्य निर्णय घ्या आणि आपल्या मेहनतीला योग्य दर मिळवा.",
    explore: "आजचा बाजारभाव पहा",
    purpose: "बनानाहब्स का?",
    purposeText:
      "कारण पारदर्शकता हीच प्रगती आहे. आम्ही केळी उत्पादक शेतकऱ्यांना व्यापारासाठी खरी ताकद देतो आणि खत-अवजारे कंपन्यांना थेट त्यांच्या हक्काच्या ग्राहकांपर्यंत (शेतकऱ्यांपर्यंत) पोहोचण्याचे सर्वात मोठे व्यासपीठ देतो!",
    ticker:
      "थेट बऱ्हाणपूर बाजार भाव, डिजिटल पावत्या आणि केळी पिकासाठी सर्वोत्तम खत ब्रँड्सची माहिती एकाच ठिकाणी मिळवा!",
    tickerBrand:
      "तुम्ही खते, कीटकनाशके किंवा केळी शेतीशी संबंधित अवजारे बनवणारे ब्रँड आहात का? तुमच्या उत्पादनांची थेट हजारो केळी उत्पादक शेतकऱ्यांपर्यंत जाहिरात करण्यासाठी आजच BananaHub वर आमच्याशी संपर्क साधा!",
    rateLabel: "आजचा बाजारभाव",
    market: "बुरहानपूर बाजार समिती",
    updated: "11 ऑगस्ट 2026 रोजी अद्ययावत",
    min: "किमान भाव",
    max: "कमाल भाव",
    current: "चालू भाव",
    per: "₹ / क्विंटल",
    vehiclesIn: "गाडी आवक",
    vehiclesSold: "गाडी विक्री",
    yesterday: "कालचा भाव",
    difference: "आजचा बदल",
    increase: "वाढ",
    noChange: "बदल नाही",
    rateNote: "हा भाव बाजार समितीच्या रोजच्या पावतीवर आधारित आहे.",
    receiptLabel: "बाजार पावती",
    receiptText: "आजच्या बाजारभावाचा मूळ पुरावा",
    productLabel: "शेतकऱ्यांसाठी उत्पादने",
    productsTitle: "केळी पिकासाठी उपयुक्त खते आणि पोषण उत्पादने",
    productUse: "हे का वापरावे?",
    productDetails: "उत्पादनाची माहिती",
    previous: "मागील उत्पादन",
    next: "पुढील उत्पादन",
    position: "पैकी",
  },
  en: {
    eyebrow: "A trusted partner for banana farmers",
    title: "The right market rate, at the right time.",
    description:
      "BananaHub brings daily banana prices, arrivals and sales information together in one simple place—so you can make confident decisions and earn a fair value for your hard work.",
    explore: "View today's rate",
    purpose: "Why BananaHubs?",
    purposeText:
      "Because transparency is progress. We give banana farmers real strength for trade, while providing fertiliser and equipment companies the largest platform to reach their rightful customers—farmers—directly.",
    ticker:
      "Get live Burhanpur market rates, digital receipts, and information about the best fertiliser brands for banana crops in one place!",
    tickerBrand:
      "Do you make fertilisers, pesticides, or equipment related to banana farming? Contact BananaHub today to advertise your products directly to thousands of banana farmers!",
    rateLabel: "Today's market rate",
    market: "Burhanpur Market Committee",
    updated: "Updated on 11 August 2026",
    min: "Minimum rate",
    max: "Maximum rate",
    current: "Current rate",
    per: "₹ / quintal",
    vehiclesIn: "Vehicle arrivals",
    vehiclesSold: "Vehicles sold",
    yesterday: "Yesterday's rate",
    difference: "Today's change",
    increase: "increase",
    noChange: "no change",
    rateNote: "Rates are based on the daily market-committee receipt.",
    receiptLabel: "Market receipt",
    receiptText: "Original proof of today's market rate",
    productLabel: "Products for farmers",
    productsTitle: "Useful fertilisers and nutrition products for banana crops",
    productUse: "Why use this?",
    productDetails: "Product details",
    previous: "Previous product",
    next: "Next product",
    position: "of",
  },
};

export default function Home({ lang }) {
  const [productIndex, setProductIndex] = useState(0);
  const [marketData, setMarketData] = useState(null);
  const [heroVideoIndex, setHeroVideoIndex] = useState(0);
  const [showWhy, setShowWhy] = useState(false);
  const t = content[lang];
  const product = fertilizerProducts[productIndex];
  const moveProduct = (direction) => {
    setShowWhy(false);
    setProductIndex((current) => (current + direction + fertilizerProducts.length) % fertilizerProducts.length);
  };

  useEffect(() => {
    if (fertilizerProducts.length < 2) return undefined;
    const timer = window.setInterval(() => moveProduct(1), 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchMarketData = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/market");
        const result = await response.json();

        if (result.success && result.data.length > 0) {
          setMarketData(result.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch market data:", error);
      }
    };

    fetchMarketData();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroVideoIndex((current) => (current + 1) % heroVideos.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="home-page">
      <section className="home-hero">
        {heroVideos.map((video, index) => (
          <video
            key={video}
            className={index === heroVideoIndex ? "hero-video is-active" : "hero-video"}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          >
            <source src={video} type="video/mp4" />
          </video>
        ))}
        <div className="container home-hero__content">
          <div className="home-hero__copy">
            <span className="home-hero__eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.description}</p>
            <a className="home-hero__button" href="#today-rate">
              {t.explore} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="home-hero__message">
            <span>●</span>
            <p>{t.purpose}</p>
            <b>{t.purposeText}</b>
          </div>
        </div>
      </section>

      <section className="information-ticker" aria-label={`${t.ticker} ${t.tickerBrand}`}>
        <div className="information-ticker__track">
          <div className="information-ticker__message">
            <span>●</span>
            {t.ticker}
            <b>✦</b>
            {t.tickerBrand}
          </div>
          <div className="information-ticker__message" aria-hidden="true">
            <span>●</span>
            {t.ticker}
            <b>✦</b>
            {t.tickerBrand}
          </div>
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
              <div>
                <span>{t.min}</span>
                <b>₹{marketData ? marketData.minPrice : 0}</b>
                <small>{t.per}</small>
              </div>
              <div className="rate-card__prices--featured">
                <span>{t.current}</span>
                <b>₹{marketData ? marketData.currentPrice : 0}</b>
                <small>{t.per}</small>
              </div>
              <div>
                <span>{t.max}</span>
                <b>₹{marketData ? marketData.maxPrice : 0}</b>
                <small>{t.per}</small>
              </div>
            </div>

            <div className="rate-card__details">
              <div>
                <span>{t.vehiclesIn}</span>
                <b>{marketData ? marketData.vehiclesIn : 0}</b>
              </div>
              <div>
                <span>{t.vehiclesSold}</span>
                <b>{marketData ? marketData.vehiclesSold : 0}</b>
              </div>
              <div>
                <span>{t.yesterday}</span>
               <b>
                   ₹{marketData ? marketData.yesterdayMinPrice : 0} /
                   ₹{marketData ? marketData.yesterdayMaxPrice : 0} /
                   ₹{marketData ? marketData.yesterdayCurrentPrice : 0}
               </b>
              </div>
              <div>
                <span>{t.difference}</span>
               <b className="rate-change">
               {marketData ? marketData.todayChange : "0"}
                 </b>
              </div>
            </div>

            <p className="rate-card__note">{t.rateNote}</p>

            <div className="rate-card__receipt">
              <div>
                <span>{t.receiptLabel}</span>
                <b>{t.receiptText}</b>
              </div>
              <img src={marketReceipt} alt={t.receiptLabel} />
            </div>
          </article>

          <aside className="product-slider" aria-roledescription="carousel" aria-label={t.productsTitle}>
            <div className="product-slider__image">
              <img
                key={product.id}
                src={product.image}
                alt={lang === "mr" ? product.mrName : product.enName}
              />
            </div>
            <div className="product-slider__content">
              <span className="product-slider__label">{t.productLabel}</span>
              <button
                className="product-slider__why"
                type="button"
                onClick={() => setShowWhy((shown) => !shown)}
                aria-expanded={showWhy}
              >
                {t.productUse} <span aria-hidden="true">{showWhy ? "−" : "+"}</span>
              </button>
              {showWhy && <p className="product-slider__answer">{lang === "mr" ? product.mrUse : product.enUse}</p>}
              <div className="product-slider__footer">
                <span>
                  {productIndex + 1} {t.position} {fertilizerProducts.length}
                </span>
                {fertilizerProducts.length > 1 && (
                  <div>
                    <button type="button" onClick={() => moveProduct(-1)} aria-label={t.previous}>
                      ←
                    </button>
                    <button type="button" onClick={() => moveProduct(1)} aria-label={t.next}>
                      →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
