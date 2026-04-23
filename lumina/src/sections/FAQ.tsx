import { Accordion } from '../components/Accordion/Accordion';
const faqData = [{ id: '1', question: 'Ücretsiz deneme için kredi kartı gerekli mi?', answer: "Hayır." }, { id: '2', question: 'Verilerimi dışa aktarabilir miyim?', answer: "Evet." }];
export const FAQ = () => (
  <section className="accordion-section section" id="faq"><div className="container accordion-section__inner"><div className="accordion-section__aside reveal"><span className="tag">SSS</span><h2 className="section-title">Aklınızdaki<br />sorular</h2><a href="#contact" className="btn btn--outline" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>Soruyu İlet</a></div><div className="reveal" style={{ transitionDelay: '.1s' }}><Accordion items={faqData} /></div></div></section>
);
