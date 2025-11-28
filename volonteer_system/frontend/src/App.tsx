// App.tsx
import { useState, useEffect } from "react";
import { apiService } from "./services/api";
import Auth from "./components/Auth/Auth";
import VolunteerCatalog from "./components/VolunteerCatalog/VolunteerCatalog";
import Events from "./components/Events/Events";
import Donations from "./components/Donations/Donations";
import About from "./components/About/About";
import Partners from "./components/Partners/Partners";
import Reports from "./components/Reports/Reports";
import Statistics from "./components/Statistics/Statistics";
import ForBusiness from "./components/ForBusiness/ForBusiness";
import Contacts from "./components/Contacts/Contacts";
import ProfileEdit from "./components/Profile/ProfileEdit";
import MyApplications from "./components/Applications/MyApplications";
import CoordinatorDashboard from "./components/Coordinator/CoordinatorDashboard";
import "./App.css";

// Импорты изображений
import PromoterIcon from "./images/icons8-промоутер-с-флаерами-мужчина-50.png";
import TelegramIcon from "./images/icons8-телеграм-94.png";
import InstagramIcon from "./images/icons8-instagram-94.png";
import VkIcon from "./images/icons8-vk-94.png";
import ForestBackground from "./images/Лес.webp";

// Модальное окно успеха
const SuccessMessage = ({ 
  message, 
  onContinue 
}: { 
  message: string; 
  onContinue: () => void; 
}) => (
  <div className="success-overlay">
    <div className="success-modal">
      <div className="success-icon">
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      </div>
      <h2 className="success-title">Успех!</h2>
      <p className="success-message">{message}</p>
      <button className="success-button" onClick={onContinue}>
        Продолжить
      </button>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<
    "main" | "auth" | "volunteers" | "events" | "donations" | "about" | "partners" | "reports" | "statistics" | "forBusiness" | "success" |
    "profile-edit" | "my-applications" | "contacts" | "coordinator-dashboard"
  >("main");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (apiService.isAuthenticated()) {
      setIsAuthenticated(true);
    }
  }, []);

  const isCoordinator = (): boolean => {
    const user = apiService.getCurrentUser();
    return Boolean(user && user.role === 'coordinator');
  };

  const handleGoToCoordinator = () => {
    console.log("Navigating to coordinator dashboard");
    setCurrentPage("coordinator-dashboard");
    setIsMenuOpen(false);
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setSuccessMessage("Вы успешно авторизовались!");
    setCurrentPage("success");
  };

  const handleLogout = () => {
    apiService.logout();
    setIsAuthenticated(false);
    setCurrentPage("main");
  };

  const handleContinueFromSuccess = () => {
    setCurrentPage("main");
  };

  // Обёртки
  const VolunteerCatalogWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Каталог волонтеров</h1>
      </div>
      <VolunteerCatalog />
    </div>
  );

  const EventsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Мероприятия</h1>
      </div>
      <Events />
    </div>
  );

  const DonationsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Учет пожертвований</h1>
      </div>
      <Donations />
    </div>
  );

  const AboutWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">О нас</h1>
      </div>
      <About 
        isAuthenticated={isAuthenticated}
        onVolunteerClick={() => setCurrentPage("auth")}
        onDonateClick={() => setCurrentPage("donations")}
        onAuthClick={() => setCurrentPage("auth")}
        onVolunteersClick={() => setCurrentPage("volunteers")}
        onForBusinessClick={() => setCurrentPage("forBusiness")}
        onAboutClick={() => setCurrentPage("about")}
        onEventsClick={() => setCurrentPage("events")}
        onDonationsClick={() => setCurrentPage("donations")}
        onContactsClick={() => setCurrentPage("contacts")}
      />
    </div>
  );

  const PartnersWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Наши партнеры</h1>
      </div>
      <Partners 
        isAuthenticated={isAuthenticated}
        onAuthClick={() => setCurrentPage("auth")}
        onVolunteersClick={() => setCurrentPage("volunteers")}
        onForBusinessClick={() => setCurrentPage("forBusiness")}
        onAboutClick={() => setCurrentPage("about")}
        onEventsClick={() => setCurrentPage("events")}
        onDonationsClick={() => setCurrentPage("donations")}
        onContactsClick={() => setCurrentPage("contacts")}
      />
    </div>
  );

  const ReportsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Отчеты</h1>
      </div>
      <Reports 
        isAuthenticated={isAuthenticated}
        onAuthClick={() => setCurrentPage("auth")}
        onVolunteersClick={() => setCurrentPage("volunteers")}
        onForBusinessClick={() => setCurrentPage("forBusiness")}
      />
    </div>
  );

  const StatisticsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Отчетность и статистика</h1>
      </div>
      <Statistics 
        isAuthenticated={isAuthenticated}
        onAuthClick={() => setCurrentPage("auth")}
        onVolunteersClick={() => setCurrentPage("volunteers")}
        onForBusinessClick={() => setCurrentPage("forBusiness")}
      />
    </div>
  );

  const ContactsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Контакты</h1>
      </div>
      <Contacts />
    </div>
  );

  const ForBusinessWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Юрлицам</h1>
      </div>
      <ForBusiness 
        isAuthenticated={isAuthenticated}
        onAuthClick={() => setCurrentPage("auth")}
        onVolunteersClick={() => setCurrentPage("volunteers")}
        onForBusinessClick={() => setCurrentPage("forBusiness")}
        onAboutClick={() => setCurrentPage("about")}
        onEventsClick={() => setCurrentPage("events")}
        onDonationsClick={() => setCurrentPage("donations")}
        onContactsClick={() => setCurrentPage("contacts")}
      />
    </div>
  );

  const ProfileEditWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Редактировать профиль</h1>
      </div>
      <ProfileEdit />
    </div>
  );

  const MyApplicationsWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Мои заявки</h1>
      </div>
      <MyApplications />
    </div>
  );

  const CoordinatorDashboardWithBack = ({ onBackToMain }: { onBackToMain: () => void }) => (
    <div className="page-container">
      <div className="page-header">
        <button className="back-button" onClick={onBackToMain}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
          На главную
        </button>
        <h1 className="page-title">Панель координатора</h1>
      </div>
      <CoordinatorDashboard />
    </div>
  );

  // Рендер
  if (currentPage === "success") {
    return <SuccessMessage message={successMessage} onContinue={handleContinueFromSuccess} />;
  }
  if (currentPage === "auth") return <Auth onBackToMain={() => setCurrentPage("main")} onAuthSuccess={handleAuthSuccess} />;
  if (currentPage === "volunteers") return <VolunteerCatalogWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "events") return <EventsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "donations") return <DonationsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "about") return <AboutWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "partners") return <PartnersWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "reports") return <ReportsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "statistics") return <StatisticsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "forBusiness") return <ForBusinessWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "contacts") return <ContactsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "profile-edit") return <ProfileEditWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "my-applications") return <MyApplicationsWithBack onBackToMain={() => setCurrentPage("main")} />;
  if (currentPage === "coordinator-dashboard") return <CoordinatorDashboardWithBack onBackToMain={() => setCurrentPage("main")} />;

  return (
    <div className="App">
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <div className="logo-container">
              <div className="logo-icon">
                <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5M2 12v5c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-5M2 12v5l10 5 10-5M2 12h20" />
                </svg>
              </div>
              <div className="logo-text">
                <div className="logo-title">Круг Добра</div>
                <div className="logo-subtitle">Система управления волонтерами и активностями</div>
              </div>
            </div>
          </div>

          <nav className="desktop-nav">
            <div className="nav-item">
              <button className="nav-link">
                О нас
                <svg className="nav-chevron" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={() => setCurrentPage("about")}>О проекте</button>
                <button className="dropdown-item" onClick={() => setCurrentPage("partners")}>Наши партнеры</button>
              </div>
            </div>

            <div className="nav-item">
              <button className="nav-link">
                Отчеты
                <svg className="nav-chevron" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={() => setCurrentPage("reports")}>Годовые отчеты</button>
                <button className="dropdown-item" onClick={() => setCurrentPage("statistics")}>Отчетность и статистика</button>
              </div>
            </div>

            <button className="nav-link simple" onClick={() => setCurrentPage("forBusiness")}>Юрлицам</button>
          </nav>

          <div className="header-right">
            {!isAuthenticated && (
              <button className="auth-link" onClick={() => setCurrentPage("auth")}>
                Вход / регистрация
              </button>
            )}

            {isAuthenticated && (
              <button className="auth-link" onClick={() => setCurrentPage("profile-edit")}>
                Профиль
              </button>
            )}

            <button className="auth-link" onClick={() => setCurrentPage("volunteers")}>Волонтерам</button>
            <button className="auth-link" onClick={() => setCurrentPage("events")}>Мероприятия</button>
            <button className="auth-link" onClick={() => setCurrentPage("donations")}>Пожертвования</button>

            {isAuthenticated && (
              <button className="btn-logout" onClick={handleLogout}>
                Выйти
              </button>
            )}

            {isAuthenticated && isCoordinator() && (
              <button className="auth-link" onClick={handleGoToCoordinator}>
                Координатор
              </button>
            )}

            <button className="btn-org" onClick={() => setCurrentPage("forBusiness")}>Организациям</button>
            <button className="lang-btn">ENG</button>

            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-section">
              <button className="mobile-menu-header">
                О нас
                <svg className="mobile-chevron" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="mobile-dropdown">
                <button className="mobile-dropdown-item" onClick={() => { setCurrentPage("about"); setIsMenuOpen(false); }}>О проекте</button>
                <button className="mobile-dropdown-item" onClick={() => { setCurrentPage("partners"); setIsMenuOpen(false); }}>Наши партнеры</button>
              </div>
            </div>

            <div className="mobile-menu-section">
              <button className="mobile-menu-header">
                Отчеты
                <svg className="mobile-chevron" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className="mobile-dropdown">
                <button className="mobile-dropdown-item" onClick={() => { setCurrentPage("reports"); setIsMenuOpen(false); }}>Годовые отчеты</button>
                <button className="mobile-dropdown-item" onClick={() => { setCurrentPage("statistics"); setIsMenuOpen(false); }}>Отчетность и статистика</button>
              </div>
            </div>

            <button className="mobile-menu-header simple" onClick={() => { setCurrentPage("forBusiness"); setIsMenuOpen(false); }}>Юрлицам</button>
            <button className="mobile-menu-header" onClick={() => { setCurrentPage("volunteers"); setIsMenuOpen(false); }}>Волонтерам</button>
            <button className="mobile-menu-header" onClick={() => { setCurrentPage("events"); setIsMenuOpen(false); }}>Мероприятия</button>
            <button className="mobile-menu-header" onClick={() => { setCurrentPage("donations"); setIsMenuOpen(false); }}>Пожертвования</button>

            {isAuthenticated && (
              <button
                className="mobile-menu-header"
                onClick={() => {
                  setCurrentPage("profile-edit");
                  setIsMenuOpen(false);
                }}
              >
                Профиль
              </button>
            )}
            {isAuthenticated && (
              <button
                className="mobile-menu-header"
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
              >
                Выйти
              </button>
            )}
            {isAuthenticated && isCoordinator() && (
              <button
                className="mobile-menu-header"
                onClick={handleGoToCoordinator}
              >
                Координатор
              </button>
            )}
            {!isAuthenticated && (
              <button
                className="mobile-menu-header"
                onClick={() => {
                  setCurrentPage("auth");
                  setIsMenuOpen(false);
                }}
              >
                Вход / регистрация
              </button>
            )}
          </div>
        )}
      </header>

      <main className="main-content">
        <div className="content-wrapper">
          <aside className="sidebar">
            <div className="progress-card">
              <div className="progress-circle">
                <div className="progress-bg"></div>
                <div className="progress-fill">
                  <div className="progress-content">
                    <div className="progress-label-small">Люди и компании принявшие участие по всей стране</div>
                    <div className="progress-value-large">4 601 000</div>
                    <div className="progress-label-medium">человек</div>
                    <div className="progress-goal">Цель: 10 000 000</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="users-card">
              <div className="users-icon">
                <svg width="24" height="24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
              <div className="users-info">
                <div className="users-label">Число пользователей проекта</div>
                <div className="users-count">17 324 человека</div>
              </div>
            </div>

            <div className="social-icons">
              <a href="#" className="social-icon vk">
                <img src={VkIcon} alt="VK" className="social-icon-img" />
              </a>
              <a href="#" className="social-icon instagram">
                <img src={InstagramIcon} alt="Instagram" className="social-icon-img" />
              </a>
              <a href="#" className="social-icon telegram">
                <img src={TelegramIcon} alt="Telegram" className="social-icon-img" />
              </a>
            </div>
          </aside>

          <div className="main-area">
            <div className="hero-image" style={{ backgroundImage: `url(${ForestBackground})` }}>
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1 className="hero-title">
                    В 2025 году огонь уничтожил леса, площадь которых превышает Московскую область и почти равна острову Сахалин
                  </h1>
                  <button className="plant-button">
                    <span>Присоединиться к команде</span>
                    <div className="plant-icon">
                      <img src={PromoterIcon} alt="Посадить деревья" className="plant-icon-img" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
            <div className="navigation-dots">
              <div className="dot active"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}