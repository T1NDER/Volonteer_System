import React from 'react';
import './About.css';

interface AboutProps {
  isAuthenticated: boolean;
  onVolunteerClick: () => void;
  onDonateClick: () => void;
  onAuthClick: () => void;
  onVolunteersClick: () => void;
  onForBusinessClick: () => void;
  onAboutClick: () => void;
  onEventsClick: () => void;
  onDonationsClick: () => void;
  onContactsClick: () => void;
}

const About: React.FC<AboutProps> = ({ 
  isAuthenticated, 
  onVolunteerClick, 
  onDonateClick,
  onAuthClick,
  onVolunteersClick,
  onForBusinessClick,
  onAboutClick,
  onEventsClick,
  onDonationsClick,
  onContactsClick
}) => {
  return (
    <div className="about-page">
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
        <h1 className="page-title">О нас</h1>
        <p className="page-subtitle">Мы - команда, посвятившая свою жизнь восстановлению и защите лесов России</p>
        
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h2 className="hero-title">Восстанавливаем леса вместе</h2>
            <p className="hero-subtitle">Наша миссия - вернуть природе то, что она потеряла, и создать будущее, где леса будут процветать</p>
          </div>
        </div>
        
        {/* Mission Section */}
        <section className="mission-section">
          <h2 className="section-title">Наша миссия</h2>
          <p className="section-subtitle">Мы верим, что каждый человек может сделать мир лучше, начиная с одного дерева</p>
          
          <div className="mission-content">
            <div className="mission-item">
              <div className="mission-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <h3 className="mission-title">Восстановление лесов</h3>
              <p className="mission-description">Мы организуем массовые посадки деревьев, уход за молодыми лесами и восстановление зон, пострадавших от пожаров и вырубок. Каждое дерево, которое мы сажаем, становится частью будущего.</p>
            </div>
            
            <div className="mission-item">
              <div className="mission-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="mission-title">Образование и просвещение</h3>
              <p className="mission-description">Мы проводим образовательные программы для детей, школьников и взрослых, чтобы повысить осведомленность о важности лесов и экологической ответственности. Знание - это первый шаг к действию.</p>
            </div>
            
            <div className="mission-item">
              <div className="mission-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <h3 className="mission-title">Создание сообщества</h3>
              <p className="mission-description">Мы объединяем людей, которые заботятся о природе. Наши волонтеры, партнеры и сторонники становятся частью большого движения, которое меняет мир к лучшему.</p>
            </div>
          </div>
        </section>
        
        {/* History Section */}
        <section className="history-section">
          <h2 className="section-title">Наша история</h2>
          <p className="section-subtitle">От небольшой инициативы до масштабного движения</p>
          
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2018</div>
                <h3 className="timeline-title">Начало пути</h3>
                <p className="timeline-description">Группа экологов и волонтеров из Москвы объединилась, чтобы посадить первые 100 деревьев в лесопарке "Сокольники". Это была скромная инициатива, но она зажгла огонек, который стал пламенем.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2019</div>
                <h3 className="timeline-title">Первые успехи</h3>
                <p className="timeline-description">Мы организовали первую масштабную акцию по посадке деревьев в Подмосковье, где было высажено более 5000 саженцев. Наши усилия привлекли внимание местных СМИ и первых партнеров.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2020</div>
                <h3 className="timeline-title">Расширение</h3>
                <p className="timeline-description">Благодаря поддержке бизнеса и частных пожертвований мы смогли расширить деятельность на другие регионы России. Создали первую онлайн-платформу для волонтеров.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2021</div>
                <h3 className="timeline-title">Образовательные программы</h3>
                <p className="timeline-description">Запустили образовательные проекты для школьников и студентов. Провели более 50 лекций и мастер-классов по экологии, в которых приняли участие более 3000 человек.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2022</div>
                <h3 className="timeline-title">Масштабирование</h3>
                <p className="timeline-description">Мы стали национальным движением. В 2022 году было высажено более 2 миллионов деревьев по всей России. Наша команда насчитывает более 10,000 активных волонтеров.</p>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-content">
                <div className="timeline-date">2023 - настоящее время</div>
                <h3 className="timeline-title">Новое поколение</h3>
                <p className="timeline-description">Сегодня мы работаем над созданием устойчивой экосистемы восстановления лесов, включающей цифровые технологии, научные исследования и международное сотрудничество. Наша цель - 100 миллионов деревьев к 2030 году.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Team Section */}
        <section className="team-section">
          <h2 className="section-title">Наша команда</h2>
          <p className="section-subtitle">Люди, стоящие за нашим движением</p>
          
          <div className="team-grid">
            <div className="team-member">
              <div className="team-avatar">А</div>
              <h3 className="team-name">Анна Петрова</h3>
              <div className="team-role">Основатель и директор</div>
              <p className="team-bio">Эколог с 15-летним опытом. Вдохновила создание проекта после личного опыта восстановления леса после пожара в 2018 году.</p>
            </div>
            
            <div className="team-member">
              <div className="team-avatar">Д</div>
              <h3 className="team-name">Дмитрий Сидоров</h3>
              <div className="team-role">Экологический эксперт</div>
              <p className="team-bio">Доктор биологических наук, специалист по лесоводству. Руководит научными исследованиями и подбором видов деревьев для посадки.</p>
            </div>
            
            <div className="team-member">
              <div className="team-avatar">М</div>
              <h3 className="team-name">Мария Кузнецова</h3>
              <div className="team-role">Координатор волонтеров</div>
              <p className="team-bio">Организует все волонтерские мероприятия, обучает новичков и создает сообщество единомышленников по всей России.</p>
            </div>
            
            <div className="team-member">
              <div className="team-avatar">И</div>
              <h3 className="team-name">Иван Орлов</h3>
              <div className="team-role">Технический директор</div>
              <p className="team-bio">Разработал нашу цифровую платформу, которая связывает волонтеров, мероприятия и пожертвования в единую экосистему.</p>
            </div>
          </div>
        </section>
        
        {/* Impact Section */}
        <section className="impact-section">
          <h2 className="impact-title">Наше влияние</h2>
          <p className="impact-subtitle">Мы не просто говорим о перемене - мы создаем ее</p>
          
          <div className="impact-stats">
            <div className="impact-stat">
              <div className="impact-number">2,347,891</div>
              <div className="impact-label">Посажено деревьев</div>
            </div>
            
            <div className="impact-stat">
              <div className="impact-number">15,423</div>
              <div className="impact-label">Активных волонтеров</div>
            </div>
            
            <div className="impact-stat">
              <div className="impact-number">127</div>
              <div className="impact-label">Регионов России</div>
            </div>
            
            <div className="impact-stat">
              <div className="impact-number">54</div>
              <div className="impact-label">Партнерских организаций</div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="cta-section">
          <h2 className="cta-title">Присоединяйтесь к нашему движению</h2>
          <p className="cta-subtitle">Каждое дерево, каждое пожертвование, каждый волонтер - это шаг к лучшему будущему для нашей планеты</p>
          
          <div className="cta-buttons">
            {!isAuthenticated && (
              <button 
                className="cta-btn cta-btn-primary" 
                onClick={onVolunteerClick}
              >
                Стать волонтером
              </button>
            )}
            <button 
              className="cta-btn cta-btn-secondary" 
              onClick={onDonateClick}
            >
              Сделать пожертвование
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

export default About;