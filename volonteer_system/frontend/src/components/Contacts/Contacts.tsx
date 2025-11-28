import React, { useState } from 'react';
import './Contacts.css';

const Contacts: React.FC = () => {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormSubmitted(true);
    setTimeout(() => {
      setIsFormSubmitted(false);
    }, 3000);
  };

  return (
    <div className="contacts-page">
      {/* Main Content */}
      <div className="container">
        <div className="page-header-content">
          <h1 className="page-title">Контакты</h1>
          <p className="page-subtitle">Свяжитесь с нами, и мы ответим на все ваши вопросы.</p>
        </div>

        <section className="contact-info-section">
          <h2 className="section-title">Наши контакты</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 className="contact-title">Адрес</h3>
              <p className="contact-text">г. Москва, ул. Экологическая, д. 1</p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-7 10l-5-5 1.41-1.41L12 10.17l7.59-7.59L21 4l-9 9z"/>
                </svg>
              </div>
              <h3 className="contact-title">Email</h3>
              <p className="contact-text">info@posadiles.ru</p>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.78 5.17 6.58 6.58l2.2-2.2c.27-.27.67-.36 1.02-.19l2.68 1.34c1.32.66 2.83-.15 3.38-1.52l1.34-2.68c.17-.35.08-.75.19-1.02l2.2 2.2c-1.44-1.44-3.78-3.78-6.58-6.58l-2.2 2.2c-.27.27-.67.36-1.02.19L8.38 3.62c-1.32-.66-2.83.15-3.38 1.52L3.64 7.82c-.17.35.08.75.19 1.02l2.2 2.2z"/>
                </svg>
              </div>
              <h3 className="contact-title">Телефон</h3>
              <p className="contact-text">+7 (495) 123-45-67</p>
            </div>
          </div>
        </section>

        <section className="contact-form-section">
          <h2 className="section-title">Напишите нам</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Имя</label>
              <input type="text" id="name" placeholder="Ваше имя" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Ваш email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Сообщение</label>
              <textarea id="message" placeholder="Ваше сообщение" rows={5} required></textarea>
            </div>
            <button type="submit" className="submit-btn">Отправить</button>
            {isFormSubmitted && (
              <div className="form-success">
                Ваше сообщение успешно отправлено! Мы ответим вам в ближайшее время.
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
};

export default Contacts;