import React, { useState } from 'react';
import './Partners.css';

interface PartnersProps {
  isAuthenticated: boolean;
  onAuthClick: () => void;
  onVolunteersClick: () => void;
  onForBusinessClick: () => void;
  // === НОВЫЕ ПРОПСЫ ДЛЯ ФУТЕРА ===
  onAboutClick: () => void;
  onEventsClick: () => void;
  onDonationsClick: () => void;
  onContactsClick: () => void;
}

const Partners: React.FC<PartnersProps> = ({ 
  isAuthenticated, 
  onAuthClick,
  onVolunteersClick,
  onForBusinessClick,
  onAboutClick,
  onEventsClick,
  onDonationsClick,
  onContactsClick
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBecomePartnerClick = () => {
    if (!isAuthenticated) {
      alert("Недоступно для не зарегистрированных пользователей.");
      return;
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Заявка успешно отправлена!");
    setIsModalOpen(false);
  };

  return (
    <div className="partners-page">
      {/* Header */}
      <header>
        <div className="header-container">
          <div className="header-left">
            <div className="logo-container">
              <div className="logo-icon">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5M2 12v5c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-5M2 7v5l10 5 10-5M2 12h20"/>
                </svg>
              </div>
              <div className="logo-text">
                <div className="logo-title">Круг Добра</div>
                <div className="logo-subtitle">Система управления волонтерами и активностями</div>
              </div>
            </div>
          </div>
          
          <div className="header-right">
            <div className="user-actions">
              {!isAuthenticated && (
                <button 
                  className="auth-links" 
                  onClick={onAuthClick}
                >
                  Вход / регистрация
                </button>
              )}
              <button 
                className="auth-links" 
                onClick={onVolunteersClick}
              >
                Волонтерам
              </button>
              <button 
                className="btn-org" 
                onClick={onForBusinessClick}
              >
                Организациям
              </button>
              <button className="lang-btn">ENG</button>
            </div>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <div className="container">
        <h1 className="page-title">Наши партнеры</h1>
        <p className="page-subtitle">Мы гордимся сотрудничеством с организациями, которые разделяют наши ценности и стремятся к сохранению природы</p>
        
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h2 className="hero-title">Вместе мы создаем будущее</h2>
            <p className="hero-subtitle">Наши партнеры - это компании и организации, которые вносят реальный вклад в восстановление лесов России</p>
          </div>
        </div>
        
        {/* Partners Grid */}
        <section className="partners-section">
          <h2 className="section-title">Наши партнеры</h2>
          <p className="section-subtitle">Организации, которые доверяют нам и поддерживают наши инициативы</p>
          
          <div className="partners-grid">
            <div className="partner-card">
              <div className="partner-logo">ЛУКОЙЛ</div>
              <h3 className="partner-name">ПАО "ЛУКОЙЛ"</h3>
              <p className="partner-description">Крупнейшая российская нефтяная компания, активно участвующая в экологических программах и восстановлении лесов</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">250,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
            
            <div className="partner-card">
              <div className="partner-logo">СБЕР</div>
              <h3 className="partner-name">ПАО "Сбербанк"</h3>
              <p className="partner-description">Крупнейший банк России, поддерживающий экологические инициативы и программы устойчивого развития</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">180,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
            
            <div className="partner-card">
              <div className="partner-logo">ГАЗПРОМ</div>
              <h3 className="partner-name">ПАО "Газпром"</h3>
              <p className="partner-description">Ведущая газовая компания мира, инвестирующая в экологические проекты и восстановление природных ресурсов</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">300,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
            
            <div className="partner-card">
              <div className="partner-logo">РОСАТОМ</div>
              <h3 className="partner-name">Госкорпорация "Росатом"</h3>
              <p className="partner-description">Мировой лидер в области ядерных технологий, активно развивающий программы экологической ответственности</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">150,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
            
            <div className="partner-card">
              <div className="partner-logo">МТС</div>
              <h3 className="partner-name">ПАО "МТС"</h3>
              <p className="partner-description">Крупнейший российский телекоммуникационный оператор, поддерживающий цифровизацию экологических проектов</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">120,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
            
            <div className="partner-card">
              <div className="partner-logo">ЯНДЕКС</div>
              <h3 className="partner-name">ООО "Яндекс"</h3>
              <p className="partner-description">Технологическая компания, развивающая IT-решения для экологического мониторинга и управления лесами</p>
              <div className="partner-stats">
                <div className="partner-stat">
                  <span className="stat-number">90,000</span>
                  <span className="stat-label">деревьев посажено</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title">Станьте нашим партнером</h2>
          <p className="cta-subtitle">Присоединяйтесь к компаниям, которые уже вносят вклад в восстановление лесов России</p>
          
          <div className="cta-buttons">
            <button className="cta-btn cta-btn-primary" onClick={handleBecomePartnerClick}>
              Стать партнером
            </button>
            <button
              className="cta-btn cta-btn-secondary"
              onClick={onForBusinessClick}
            >
              Узнать подробнее
            </button>
          </div>
        </section>
      </div>
      
      {/* Modal Window */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>×</button>
            <h2 className="modal-title">Станьте нашим партнером</h2>
            <p className="modal-subtitle">Присоединяйтесь к компаниям, которые уже вносят вклад в восстановление лесов России</p>
            
            <form className="application-form" onSubmit={handleSubmitApplication}>
              <div className="form-group">
                <label htmlFor="companyName">Название компании *</label>
                <input type="text" id="companyName" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="contactPerson">Контактное лицо *</label>
                <input type="text" id="contactPerson" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Электронная почта *</label>
                <input type="email" id="email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input type="tel" id="phone" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Сообщение</label>
                <textarea id="message" rows={4}></textarea>
              </div>
              
              <button type="submit" className="submit-button">Отправить заявку</button>
            </form>
          </div>
        </div>
      )}

      {/* Footer — ОБНОВЛЁННЫЙ */}
      <footer>
        <div className="footer-content">
          <div className="footer-logo">
            <svg width="30" height="30" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5M2 12v5c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-5M2 7v5l10 5 10-5M2 12h20"/>
            </svg>
          </div>
          <p className="footer-text">Мы - команда, посвятившая свою жизнь восстановлению и защите лесов России. Наша миссия - вернуть природе то, что она потеряла, и создать будущее, где леса будут процветать.</p>
          <div className="footer-links">
            <button className="footer-link" onClick={onAboutClick}>О нас</button>
            <button className="footer-link" onClick={onEventsClick}>Мероприятия</button>
            <button className="footer-link" onClick={onDonationsClick}>Пожертвования</button>
            <button className="footer-link" onClick={onVolunteersClick}>Волонтерам</button>
            <button className="footer-link" onClick={onContactsClick}>Контакты</button>
          </div>
          <p className="footer-copyright">© 2025 Круг Добра. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};

export default Partners;