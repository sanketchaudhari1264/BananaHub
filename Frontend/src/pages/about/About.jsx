import './About.css';
import { Link } from 'react-router-dom';

const content = {
  mr: {
    eyebrow: 'आमच्याबद्दल',
    title: 'BananaHub — केळी शेतकऱ्यांचा विश्वासू साथी',
    subtitle: 'पारदर्शकता, माहिती आणि प्रगती यांचा संगम.',
    whoTitle: 'आम्ही कोण आहोत?',
    whoText: 'BananaHub ही एक डिजिटल माहिती सेवा आहे जी विशेषतः जळगाव आणि बऱ्हाणपूर परिसरातील केळी उत्पादक शेतकऱ्यांसाठी बनवली आहे. आमचे ध्येय म्हणजे शेतकऱ्यांना रोजचा बाजारभाव, डिजिटल पावती, खत-उत्पादनांची माहिती आणि शेतीसंबंधित प्रश्नांची उत्तरे एका ठिकाणी उपलब्ध करून देणे.',
    missionTitle: 'आमचे ध्येय',
    missionText: 'शेतकऱ्यांना योग्य वेळी योग्य माहिती मिळावी आणि त्यांना आपल्या मेहनतीचा योग्य मोबदला मिळावा — हेच BananaHub चे मूळ उद्दिष्ट आहे.',
    founderTitle: 'संस्थापक',
    founderName: 'संकेत आतिश चौधरी',
    founderLocation: 'पिलखेडा, जळगाव',
    founderContact: '7620183105',
    founderBio: 'संकेत चौधरी हे जळगाव जिल्ह्यातील एक तरुण उद्योजक आहेत ज्यांनी केळी उत्पादक शेतकऱ्यांची समस्या जवळून अनुभवली ഇരു. त्यांनी BananaHub ची स्थापना केली जेणेकरून शेतकऱ्यांना बाजारभावाची सत्य माहिती मिळावी आणि त्यांच्या शेतीला आधुनिक तंत्रज्ञानाचा आधार मिळावा.',
    valuesTitle: 'आमची मूल्ये',
    values: [
      { icon: '🔍', title: 'पारदर्शकता', text: 'बाजारभावाची खरी आणि वेळेवर माहिती — कोणत्याही मध्यस्थाशिवाय.' },
      { icon: '🌱', title: 'शेतकरी केंद्रित', text: 'प्रत्येक निर्णय शेतकऱ्यांच्या फायद्याचा विचार करून घेतला जातो.' },
      { icon: '📱', title: 'डिजिटल प्रगती', text: 'आधुनिक तंत्रज्ञानाचा वापर करून शेतकऱ्यांचे जीवन सोपे करणे.' },
    ],
    ctaText: 'आमच्याशी संपर्क साधा',
    ctaBtn: 'संपर्क करा',
  },
  en: {
    eyebrow: 'About Us',
    title: 'BananaHub — A Trusted Partner for Banana Farmers',
    subtitle: 'Where transparency, information and progress meet.',
    whoTitle: 'Who We Are',
    whoText: 'BananaHub is a digital information service built specifically for banana-growing farmers in the Jalgaon and Burhanpur regions. Our goal is to provide farmers with daily market rates, digital receipts, fertiliser product information, and answers to farming questions — all in one place.',
    missionTitle: 'Our Mission',
    missionText: 'To ensure that farmers receive the right information at the right time and get a fair return for their hard work — that is the core purpose of BananaHub.',
    founderTitle: 'Founder',
    founderName: 'Sanket Atish Chaudhari',
    founderLocation: 'Pilkheda, Jalgaon',
    founderContact: '7620183105',
    founderBio: 'Sanket Chaudhari is a young entrepreneur from Jalgaon district who has experienced the challenges of banana-growing farmers first-hand. He founded BananaHub to ensure that farmers have access to accurate market information and modern agricultural guidance.',
    valuesTitle: 'Our Values',
    values: [
      { icon: '🔍', title: 'Transparency', text: 'Real and timely market rate information — without any middlemen.' },
      { icon: '🌱', title: 'Farmer-First', text: 'Every decision is made with the farmer\'s benefit in mind.' },
      { icon: '📱', title: 'Digital Progress', text: 'Using modern technology to make farmers\' lives easier.' },
    ],
    ctaText: 'Get in touch with us',
    ctaBtn: 'Contact Us',
  },
};

export default function About({ lang }) {
  const t = content[lang];
  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="container">
          <span className="page-hero__eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-grid">
          <div className="about-who">
            <span className="about-tag">🌿</span>
            <h2>{t.whoTitle}</h2>
            <p>{t.whoText}</p>
          </div>
          <div className="about-mission">
            <span className="about-tag">🎯</span>
            <h2>{t.missionTitle}</h2>
            <p>{t.missionText}</p>
          </div>
        </div>
      </section>

      <section className="founder-section">
        <div className="container">
          <div className="founder-card">
            <div className="founder-avatar">SC</div>
            <div className="founder-info">
              <span className="founder-label">{t.founderTitle}</span>
              <h2>{t.founderName}</h2>
              <div className="founder-meta">
                <span>📍 {t.founderLocation}</span>
                <a href={`tel:${t.founderContact}`} className="founder-phone">📞 {t.founderContact}</a>
              </div>
              <p>{t.founderBio}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2 className="values-title">{t.valuesTitle}</h2>
          <div className="values-grid">
            {t.values.map((v, i) => (
              <div key={i} className="value-card">
                <span className="value-icon">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <p>{t.ctaText}</p>
          <Link to="/contact" className="about-cta-btn">{t.ctaBtn} →</Link>
        </div>
      </section>
    </div>
  );
}
