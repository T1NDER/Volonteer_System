import React, { useState } from 'react';
import './ForBusiness.css';

interface ForBusinessProps {
  isAuthenticated: boolean;
  onAuthClick: () => void;
  onVolunteersClick: () => void;
  onForBusinessClick: () => void;
  onAboutClick: () => void;
  onEventsClick: () => void;
  onDonationsClick: () => void;
  onContactsClick: () => void;
}

const ForBusiness: React.FC<ForBusinessProps> = ({ 
  isAuthenticated, 
  onAuthClick,
  onVolunteersClick,
  onForBusinessClick,
  onAboutClick,
  onEventsClick,
  onDonationsClick,
  onContactsClick
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const openModal = (title: string, content: string) => {
    setModalContent({ title, content });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
  };

  const handleGetProposal = (e: React.MouseEvent) => {
    e.preventDefault();
    openModal("Партнерство", "Спасибо за интерес к партнерству! Мы свяжемся с вами в ближайшее время.");
  };

  const handleDownloadPackage = (e: React.MouseEvent) => {
    e.preventDefault();
    alert('Загрузка пакета для партнеров началась...');
  };

  return (
    <div className="for-business-page">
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

      {/* Main Content */}
      <div className="container">
        <div className="page-header-content">
          <h1 className="page-title">Юрлицам</h1>
          <p className="page-subtitle">Создайте экологический имидж вашей компании и внесите реальный вклад в восстановление лесов России</p>
        </div>

        {/* Объединенная секция "Отчетность и статистика" и "Цифры, которые говорят сами за себя" */}
        <div className="green-hero-section">
          <div className="green-hero-content">
            <h2 className="green-title">Отчетность и статистика</h2>
            <p className="green-subtitle">Подробная аналитика и статистика нашей деятельности по восстановлению лесов России</p>
            
            <h2 className="green-title">Цифры, которые говорят сами за себя</h2>
            <p className="green-subtitle">Мы ведем подробную статистику всех наших проектов для обеспечения полной прозрачности</p>
          </div>
        </div>

        {/* Преимущества партнерства */}
        <section className="benefits-section">
          <h2 className="section-title">Преимущества партнерства</h2>
          <p className="section-subtitle">Почему компании выбирают сотрудничество с проектом "Посади лес"</p>

          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Повышение репутации</h3>
              <p className="benefit-description">Партнерство с экологическим проектом демонстрирует вашу социальную ответственность и заботу об окружающей среде, что положительно влияет на имидж бренда.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Улучшение корпоративной культуры</h3>
              <p className="benefit-description">Вовлечение сотрудников в экологические проекты повышает их лояльность, мотивацию и командный дух.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Корпоративные волонтерские программы</h3>
              <p className="benefit-description">Организуйте командные мероприятия для сотрудников, улучшая их физическое и психическое здоровье на свежем воздухе.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Финансовые преимущества</h3>
              <p className="benefit-description">Инвестиции в экологические проекты могут быть учтены как расходы на благотворительность и социальную ответственность, что имеет налоговые преимущества.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Прозрачность и отчетность</h3>
              <p className="benefit-description">Полная прозрачность всех операций, регулярные отчеты и возможность публиковать результаты сотрудничества в ваших корпоративных материалах.</p>
            </div>

            <div className="benefit-card">
              <div className="benefit-icon">
                <svg width="40" height="40" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <h3 className="benefit-title">Маркетинговые возможности</h3>
              <p className="benefit-description">Размещение логотипа компании на всех материалах проекта, включая отчеты, сайт, социальные сети и мероприятия.</p>
            </div>
          </div>
        </section>

        {/* Программы сотрудничества */}
        <section className="programs-section">
          <h2 className="section-title">Программы сотрудничества</h2>
          <p className="section-subtitle">Выберите подходящий формат партнерства для вашей компании</p>

          <div className="programs-grid">
            <div className="program-card">
              <div className="program-header">
                <h3 className="program-title">Старт</h3>
                <div className="program-badge">Для малого бизнеса</div>
              </div>
              <div className="program-body">
                <h4 className="program-title">Базовое партнерство</h4>
                <p className="program-description">Идеально для компаний, которые хотят впервые вступить в экологическое партнерство.</p>

                <div className="program-features">
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Посадка до 100 деревьев в год</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Размещение логотипа на сайте проекта</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Упоминание в социальных сетях</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Отчет о посаженных деревьях</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Участие в одном мероприятии в год</div>
                  </div>
                </div>

                <div className="program-cta">
                  <button className="program-btn" onClick={(e) => { 
                    e.preventDefault(); 
                    openModal("Старт", "Детальная информация о программе Старт: базовое партнерство для малого бизнеса. Посадка до 100 деревьев в год, размещение логотипа на сайте, упоминание в социальных сетях, регулярные отчеты и участие в одном мероприятии в год."); 
                  }}>
                    Узнать подробнее
                  </button>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-header">
                <h3 className="program-title">Профессионал</h3>
                <div className="program-badge">Для среднего бизнеса</div>
              </div>
              <div className="program-body">
                <h4 className="program-title">Корпоративное партнерство</h4>
                <p className="program-description">Оптимальный выбор для компаний, стремящихся к устойчивому развитию и социальной ответственности.</p>

                <div className="program-features">
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Посадка до 1000 деревьев в год</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Размещение логотипа на всех материалах</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Регулярные публикации в СМИ</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Два корпоративных мероприятия в год</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Отчеты с фотографиями и данными</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Создание собственного леса с названием компании</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Участие в разработке экологических программ</div>
                  </div>
                </div>

                <div className="program-cta">
                  <button className="program-btn" onClick={(e) => { 
                    e.preventDefault(); 
                    openModal("Профессионал", "Детальная информация о программе Профессионал: корпоративное партнерство для среднего бизнеса. Посадка до 1000 деревьев в год, полное брендирование всех мероприятий, регулярные публикации в СМИ и два корпоративных мероприятия в год."); 
                  }}>
                    Узнать подробнее
                  </button>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-header">
                <h3 className="program-title">Лидер</h3>
                <div className="program-badge">Для крупных компаний</div>
              </div>
              <div className="program-body">
                <h4 className="program-title">Стратегическое партнерство</h4>
                <p className="program-description">Для компаний, которые хотят стать лидерами в области устойчивого развития.</p>

                <div className="program-features">
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Посадка более 1000 деревьев в год</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Полное брендирование всех мероприятий</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Публикации в крупных СМИ и отраслевых изданиях</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">4-6 корпоративных мероприятий в год</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Персональный менеджер по экологическим программам</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Разработка и реализация собственных экопроектов</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Публикация ежегодного экологического отчета</div>
                  </div>
                  <div className="feature-item">
                    <div className="feature-icon">✓</div>
                    <div className="feature-text">Участие в научных исследованиях</div>
                  </div>
                </div>

                <div className="program-cta">
                  <button className="program-btn" onClick={(e) => { 
                    e.preventDefault(); 
                    openModal("Лидер", "Детальная информация о программе Лидер: стратегическое партнерство для крупных компаний. Посадка более 1000 деревьев в год, полное брендирование всех мероприятий, публикации в крупных СМИ и 4-6 корпоративных мероприятий в год."); 
                  }}>
                    Узнать подробнее
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Уровни партнерства */}
        <section className="partnership-section">
          <h2 className="section-title">Уровни партнерства</h2>
          <p className="section-subtitle">Гибкие условия сотрудничества для любых бюджетов</p>

          <div className="partnership-grid">
            <div className="partnership-level">
              <h3 className="partnership-name">Золотой партнер</h3>
              <div className="partnership-price">От 500 000 ₽/год</div>
              <div className="partnership-features">
                <div className="partnership-feature">Посадка до 5000 деревьев</div>
                <div className="partnership-feature">Экологический брендированный лес</div>
                <div className="partnership-feature">Создание экологического проекта под вашим брендом</div>
                <div className="partnership-feature">Публикации в СМИ и отраслевых изданиях</div>
                <div className="partnership-feature">Участие в международных экологических конференциях</div>
                <div className="partnership-feature">Персональный менеджер</div>
                <div className="partnership-feature">Разработка корпоративного экологического стандарта</div>
              </div>
              <div className="partnership-cta">
                <button className="partnership-btn primary" onClick={handleGetProposal}>Получить предложение</button>
              </div>
            </div>

            <div className="partnership-level featured">
              <h3 className="partnership-name">Серебряный партнер</h3>
              <div className="partnership-price">От 200 000 ₽/год</div>
              <div className="partnership-features">
                <div className="partnership-feature">Посадка до 2000 деревьев</div>
                <div className="partnership-feature">Название леса с логотипом компании</div>
                <div className="partnership-feature">Регулярные публикации в соцсетях</div>
                <div className="partnership-feature">4 корпоративных мероприятия в год</div>
                <div className="partnership-feature">Ежеквартальные отчеты с фото</div>
                <div className="partnership-feature">Размещение логотипа на всех материалах</div>
                <div className="partnership-feature">Участие в научных исследованиях</div>
              </div>
              <div className="partnership-cta">
                <button className="partnership-btn primary" onClick={handleGetProposal}>Получить предложение</button>
              </div>
            </div>

            <div className="partnership-level">
              <h3 className="partnership-name">Бронзовый партнер</h3>
              <div className="partnership-price">От 50 000 ₽/год</div>
              <div className="partnership-features">
                <div className="partnership-feature">Посадка до 500 деревьев</div>
                <div className="partnership-feature">Размещение логотипа на сайте</div>
                <div className="partnership-feature">2 корпоративных мероприятия в год</div>
                <div className="partnership-feature">Ежеквартальные отчеты</div>
                <div className="partnership-feature">Упоминание в социальных сетях</div>
                <div className="partnership-feature">Сертификат экологического партнера</div>
                <div className="partnership-feature">Индивидуальная консультация</div>
              </div>
              <div className="partnership-cta">
                <button className="partnership-btn secondary" onClick={handleGetProposal}>Получить предложение</button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq-section">
          <h2 className="section-title">Часто задаваемые вопросы</h2>

          {[
            {
              question: "Какие документы нужны для заключения партнерства?",
              answer: "Для заключения партнерства необходимо предоставить: свидетельство о регистрации юридического лица, ИНН, ОГРН, уставные документы и заполненную анкету партнера. Мы подготовим договор о сотрудничестве, который будет соответствовать требованиям законодательства РФ."
            },
            {
              question: "Можно ли участвовать в мероприятиях с сотрудниками?",
              answer: "Конечно! Мы специально разработали корпоративные волонтерские программы, которые позволяют вашим сотрудникам участвовать в посадке деревьев, уходе за лесами и образовательных мероприятиях. Это отличный способ укрепить командный дух и повысить лояльность персонала."
            },
            {
              question: "Есть ли возможность получить налоговые льготы?",
              answer: "Да, инвестиции в экологические проекты могут быть учтены как расходы на благотворительность и социальную ответственность. Согласно ст. 264 НК РФ, расходы на экологические проекты могут быть учтены при расчете налога на прибыль. Мы предоставим все необходимые документы для бухгалтерии."
            },
            {
              question: "Как происходит отслеживание результатов?",
              answer: "Все наши проекты сопровождаются системой мониторинга: мы используем GPS-трекинг посаженных деревьев, регулярные фотодокументирование и отчеты по приживаемости. Вы получаете доступ к личному кабинету, где можно отслеживать динамику вашего вклада в реальном времени."
            },
            {
              question: "Можно ли создать лес в память о компании или сотруднике?",
              answer: "Да, мы предлагаем возможность создания памятных лесов. Вы можете назвать лес в честь вашей компании, юбилея, памяти сотрудника или в честь важного события. Мы создадим уникальный мемориальный участок с информационной табличкой и отдельным отчетом."
            },
            {
              question: "Как долго действует партнерство?",
              answer: "Партнерство заключается на год с возможностью продления. Мы работаем на долгосрочной основе и стремимся строить долгосрочные отношения с нашими партнерами. При продлении партнерства вы получаете дополнительные преимущества и скидки."
            }
          ].map((faq, index) => (
            <div key={index} className={`faq-item ${activeFaq === index ? 'active' : ''}`}>
              <div className="faq-question" onClick={() => toggleFaq(index)}>
                {faq.question}
                <div className="faq-toggle">{activeFaq === index ? '-' : '+'}</div>
              </div>
              <div className="faq-answer">
                {faq.answer}
              </div>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="cta-section">
          <h2 className="cta-title">Готовы начать сотрудничество?</h2>
          <p className="cta-subtitle">Свяжитесь с нами, чтобы получить индивидуальное предложение и начать создавать экологическое наследие вместе</p>

          <div className="cta-buttons">
            <button className="cta-btn cta-btn-primary" onClick={handleGetProposal}>Получить предложение</button>
            <button className="cta-btn cta-btn-secondary" onClick={handleDownloadPackage}>Скачать пакет для партнеров</button>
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

      {/* Модальное окно для детальной информации */}
      {isModalOpen && modalContent && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">{modalContent.title}</h2>
              <button className="close-modal" onClick={closeModal}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <p>{modalContent.content}</p>
            </div>
            <div className="modal-footer">
              <button className="modal-btn modal-btn-secondary" onClick={closeModal}>
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForBusiness;