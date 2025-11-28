import React from 'react';
import './Statistics.css';

interface StatisticsProps {
  isAuthenticated: boolean;
  onAuthClick: () => void;
  onVolunteersClick: () => void;
  onForBusinessClick: () => void;
}

const Statistics: React.FC<StatisticsProps> = ({ 
  isAuthenticated, 
  onAuthClick,
  onVolunteersClick,
  onForBusinessClick
}) => {
  const handleRequestReport = () => {
    alert("Ваш запрос на отчёт отправлен. Мы свяжемся с вами в ближайшее время.");
  };

  const handleDownloadData = () => {
    alert("Данные скачиваются...");
  };

  return (
    <div className="statistics-page">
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
        <h1 className="page-title">Отчетность и статистика</h1>
        <p className="page-subtitle">Подробная аналитика и статистика нашей деятельности по восстановлению лесов России</p>
        
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h2 className="hero-title">Цифры, которые говорят сами за себя</h2>
            <p className="hero-subtitle">Мы ведем подробную статистику всех наших проектов для обеспечения полной прозрачности</p>
          </div>
        </div>
        
        {/* Main Stats */}
        <section className="main-stats-section">
          <h2 className="section-title">Основные показатели</h2>
          
          <div className="stats-grid">
            <div className="stat-card large">
              <div className="stat-icon">🌳</div>
              <div className="stat-content">
                <div className="stat-number">2,347,891</div>
                <div className="stat-label">Деревьев посажено</div>
                <div className="stat-trend positive">+12% за год</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-content">
                <div className="stat-number">15,423</div>
                <div className="stat-label">Активных волонтеров</div>
                <div className="stat-trend positive">+8% за год</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">🏢</div>
              <div className="stat-content">
                <div className="stat-number">54</div>
                <div className="stat-label">Партнерских организаций</div>
                <div className="stat-trend positive">+15% за год</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">📍</div>
              <div className="stat-content">
                <div className="stat-number">127</div>
                <div className="stat-label">Регионов России</div>
                <div className="stat-trend positive">+5% за год</div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Detailed Statistics */}
        <section className="detailed-stats-section">
          <h2 className="section-title">Детальная статистика</h2>
          
          <div className="tab-content">
            <div className="chart-placeholder">
              [График динамики посадок деревьев по годам]
            </div>
            
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Год</th>
                  <th>Посажено деревьев</th>
                  <th>Прирост</th>
                  <th>Бюджет (млн ₽)</th>
                  <th>Волонтеров</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2024</td>
                  <td>892,456</td>
                  <td className="positive">+12.3%</td>
                  <td>54.8</td>
                  <td>15,423</td>
                </tr>
                <tr>
                  <td>2023</td>
                  <td>794,321</td>
                  <td className="positive">+15.7%</td>
                  <td>48.2</td>
                  <td>13,456</td>
                </tr>
                <tr>
                  <td>2022</td>
                  <td>686,543</td>
                  <td className="positive">+22.1%</td>
                  <td>39.5</td>
                  <td>11,234</td>
                </tr>
                <tr>
                  <td>2021</td>
                  <td>562,189</td>
                  <td className="positive">+18.9%</td>
                  <td>32.1</td>
                  <td>9,876</td>
                </tr>
                <tr>
                  <td>2020</td>
                  <td>472,891</td>
                  <td className="positive">+25.4%</td>
                  <td>26.8</td>
                  <td>8,543</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title">Нужна более детальная статистика?</h2>
          <p className="cta-subtitle">Свяжитесь с нами для получения индивидуального отчета или данных для исследований</p>
          
          <div className="cta-buttons">
            <button className="cta-btn cta-btn-primary" onClick={handleRequestReport}>
              Запросить отчет
            </button>
            <button className="cta-btn cta-btn-secondary" onClick={handleDownloadData}>
              Скачать данные
            </button>
          </div>
        </section>
      </div>
      
      {/* Footer */}
      <footer>
        <div className="footer-content">
          <div className="footer-logo">
            <svg width="30" height="30" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5M2 12v5c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-5M2 7v5l10 5 10-5M2 12h20"/>
            </svg>
          </div>
          <p className="footer-text">Мы - команда, посвятившая свою жизнь восстановлению и защите лесов России. Наша миссия - вернуть природе то, что она потеряла, и создать будущее, где леса будут процветать.</p>
          <div className="footer-links">
            <a href="#" className="footer-link">О нас</a>
            <a href="#" className="footer-link">Мероприятия</a>
            <a href="#" className="footer-link">Пожертвования</a>
            <a href="#" className="footer-link">Волонтерам</a>
            <a href="#" className="footer-link">Контакты</a>
          </div>
          <p className="footer-copyright">© 2025 Круг Добра. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};

export default Statistics;