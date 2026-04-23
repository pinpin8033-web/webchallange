import { useState, useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { Hero } from './sections/Hero';
import { Features } from './sections/Features';
import { Pricing } from './sections/Pricing';
import { FAQ } from './sections/FAQ';
import { Modal } from './components/Modal/Modal';
import { Button } from './components/Button/Button';

function App() {
  const { theme, toggleTheme } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    }, { threshold: 0.1 });
    revealEls.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="navbar" aria-label="Ana gezinme">
        <div className="container navbar__inner">
          <a href="#" className="navbar__logo">Lumi<span>na</span></a>
          <ul className="navbar__nav" role="list">
            <li><a href="#features">Özellikler</a></li>
            <li><a href="#pricing">Fiyatlar</a></li>
            <li><a href="#faq">SSS</a></li>
            <li><a href="#contact">İletişim</a></li>
          </ul>
          <div className="navbar__actions">
            <button className="btn-theme" onClick={toggleTheme} aria-label="Temayı değiştir">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>
            <Button variant="outline" onClick={() => setIsModalOpen(true)}>Demo İzle</Button>
            <a href="#contact" className="btn btn--primary">Ücretsiz Başla</a>
          </div>
        </div>
      </nav>

      <main>
        <Hero onOpenModal={() => setIsModalOpen(true)} />
        <Features />
        <Pricing onOpenModal={() => setIsModalOpen(true)} />
        <FAQ />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p className="footer__copy">© 2025 Lumina. Tüm hakları saklıdır.</p>
          <ul className="footer__links" role="list">
            <li><a href="#">Gizlilik</a></li>
            <li><a href="#">Kullanım Şartları</a></li>
            <li><a href="#">KVKK</a></li>
            <li><a href="#contact">İletişim</a></li>
          </ul>
        </div>
      </footer>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Lumina Nasıl Çalışır?">
        <p>Lumina, ekibinizin tüm araçlarını ve verilerini tek bir akıllı platform üzerinde birleştiren bir iş yönetim çözümüdür.</p>
        <ol style={{ paddingLeft: '1.2rem', color: 'var(--clr-text-muted)', fontSize: '.92rem', lineHeight: 2, marginBottom: '2rem' }}>
          <li>Ücretsiz hesap oluşturun</li>
          <li>Entegrasyonlarınızı bağlayın</li>
          <li>Ekibinizi davet edin</li>
          <li>Üretkenliğinizi izleyin 🚀</li>
        </ol>
        <div className="modal__footer">
          <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Kapat</Button>
          <a href="#contact" className="btn btn--primary" onClick={() => setIsModalOpen(false)}>Hemen Başla</a>
        </div>
      </Modal>
    </>
  );
}

export default App;