import React, { useState, useEffect } from 'react';
import './Reports.css';

interface ReportsProps {
  isAuthenticated: boolean;
  onAuthClick: () => void;
  onVolunteersClick: () => void;
  onForBusinessClick: () => void;
}

// Тип для отчёта (должен соответствовать ответу API)
interface Report {
  id: number;
  title: string;
  report_type: 'financial' | 'operational' | 'environmental' | 'regional';
  date: string; // Формат: "15.01.2025"
  summary: string;
  file: string; // URL к файлу PDF
  file_size: string; // Пример: "4.2 МБ"
  year: number;
  region: string;
}

const Reports: React.FC<ReportsProps> = ({ 
  isAuthenticated, 
  onAuthClick,
  onVolunteersClick,
  onForBusinessClick
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // === Состояния фильтров ===
  const [reportType, setReportType] = useState('');
  const [year, setYear] = useState('');
  const [region, setRegion] = useState('');

  // === Состояния данных ===
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // === Загрузка данных с API ===
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      setError(null);
      
      // Строим строку запроса
      const queryParams = new URLSearchParams();
      if (reportType) queryParams.append('report_type', reportType);
      if (year) queryParams.append('year', year);
      if (region) queryParams.append('region', region);

      try {
        const response = await fetch(`/api/reports/?${queryParams.toString()}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: Report[] = await response.json();
        setReports(data);
      } catch (err) {
        console.error('Ошибка при загрузке отчётов:', err);
        setError('Не удалось загрузить отчёты. Попробуйте позже.');
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [reportType, year, region]); // Запрашивать при изменении фильтров

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleResetFilters = () => {
    setReportType('');
    setYear('');
    setRegion('');
  };

  const handleDownloadPdf = () => {
    alert('Загрузка началась...');
  };

  // === Вспомогательная функция для отображения типа отчёта ===
  const getReportTypeLabel = (type: string): string => {
    switch(type) {
      case 'financial': return 'Финансовый отчёт';
      case 'operational': return 'Операционный отчёт';
      case 'environmental': return 'Экологический отчёт';
      case 'regional': return 'Региональный отчёт';
      default: return 'Отчёт';
    }
  };

  return (
    <div className="reports-page">
      {/* Header — ТОЧНАЯ КОПИЯ ИЗ About.tsx и Partners.tsx */}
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
        <h1 className="page-title">Отчёты</h1>
        <p className="page-subtitle">Прозрачность и открытость — наши приоритеты. Здесь вы найдете подробные отчеты о нашей деятельности, финансах и результатах</p>
        
        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <h2 className="hero-title">Наши достижения</h2>
            <p className="hero-subtitle">Ежегодно мы публикуем детальные отчеты о проделанной работе, чтобы каждый мог убедиться в эффективности наших усилий</p>
          </div>
        </div>
        
        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <div className="filter-item">
              <label className="filter-label">Тип отчёта</label>
              <select 
                className="filter-select"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
              >
                <option value="">Все типы</option>
                <option value="financial">Финансовые отчёты</option>
                <option value="operational">Операционные отчёты</option>
                <option value="environmental">Экологические отчёты</option>
                <option value="regional">Региональные отчёты</option>
              </select>
            </div>
            
            <div className="filter-item">
              <label className="filter-label">Год</label>
              <select 
                className="filter-select"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">Все годы</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
              </select>
            </div>
            
            <div className="filter-item">
              <label className="filter-label">Регион</label>
              <select 
                className="filter-select"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                <option value="">Все регионы</option>
                <option value="moscow">Москва и Московская область</option>
                <option value="leningrad">Ленинградская область</option>
                <option value="siberia">Сибирь</option>
                <option value="ural">Урал</option>
                <option value="far-east">Дальний Восток</option>
              </select>
            </div>
          </div>
          
          <div className="filter-buttons">
            <button className="filter-btn filter-btn-secondary" onClick={handleResetFilters}>Сбросить</button>
            {/* Кнопка "Применить" не нужна — фильтрация происходит автоматически */}
          </div>
        </div>
        
        {/* Stats Section (можно оставить статичной или тоже загружать с API) */}
        <section className="stats-section">
          <h2 className="section-title">Ключевые показатели</h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">2,347,891</div>
              <div className="stat-label">Деревьев посажено</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">54,892,345 ₽</div>
              <div className="stat-label">Привлечено средств</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">15,423</div>
              <div className="stat-label">Активных волонтеров</div>
            </div>
            
            <div className="stat-card">
              <div className="stat-number">127</div>
              <div className="stat-label">Регионов России</div>
            </div>
          </div>
        </section>
        
        {/* Reports List */}
        <div className="reports-list">
          {loading ? (
            <div className="loading">
              <p>Загрузка отчётов...</p>
            </div>
          ) : error ? (
            <div className="error">
              <p>{error}</p>
            </div>
          ) : reports.length > 0 ? (
            reports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <div>
                    <h3 className="report-title">{report.title}</h3>
                    <div className="report-date">Опубликовано: {report.date}</div>
                  </div>
                </div>
                <div className="report-body">
                  <div className={`report-type type-${report.report_type}`}>
                    {getReportTypeLabel(report.report_type)}
                  </div>
                  <p className="report-summary">{report.summary}</p>
                  
                  {/* Здесь можно отобразить детали, если они есть в API */}
                  {/* Для простоты оставим как есть */}
                </div>
                <div className="card-footer">
                  <button className="download-link" onClick={handleDownloadPdf}>
                    <svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 16l4-5h-3V4h-2v7H8l4 5zm-6-2V9l-2-2V4h12v3h-2V6h-8v3l2 2v5H6z"/></svg>
                    Скачать PDF ({report.file_size})
                  </button>
                  <button className="view-more" onClick={handleOpenModal}>Подробнее</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить параметры фильтрации.</p>
            </div>
          )}
        </div>
      </div>

      {/* Report Modal (можно расширить для показа конкретного отчёта) */}
      {isModalOpen && (
        <div className="modal" id="report-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Просмотр отчёта</h2>
              <button className="close-modal" onClick={handleCloseModal}>&times;</button>
            </div>
            <div className="modal-body">
              <p>Детальная информация об отчёте будет доступна в будущем.</p>
            </div>
            <div className="modal-footer">
              <button className="modal-btn modal-btn-secondary" onClick={handleCloseModal}>Закрыть</button>
              <button className="modal-btn modal-btn-primary" onClick={handleDownloadPdf}>Скачать PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;