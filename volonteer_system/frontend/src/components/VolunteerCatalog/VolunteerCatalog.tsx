import React, { useState } from 'react';
import './VolunteerCatalog.css';

interface Volunteer {
  id: number;
  name: string;
  role: string;
  age: number;
  experience: string;
  events: number;
  skills: string[];
  rating: number;
  availability: string;
  avatar: string;
}

// Статические данные — не изменяются, поэтому не требуют состояния
const VOLUNTEERS: Volunteer[] = [
  {
    id: 1,
    name: "Анна Петрова",
    role: "Волонтер-координатор",
    age: 28,
    experience: "2 года",
    events: 15,
    skills: ["Посадка", "Организация", "Образование"],
    rating: 4.8,
    availability: "anytime",
    avatar: "А"
  },
  {
    id: 2,
    name: "Дмитрий Сидоров",
    role: "Эксперт по лесоводству",
    age: 35,
    experience: "5 лет",
    events: 32,
    skills: ["Лесоводство", "Обучение", "Экспертиза"],
    rating: 4.9,
    availability: "anytime",
    avatar: "Д"
  },
  {
    id: 3,
    name: "Мария Кузнецова",
    role: "Волонтер-новичок",
    age: 22,
    experience: "3 месяца",
    events: 3,
    skills: ["Посадка", "Фотоотчет"],
    rating: 4.2,
    availability: "weekend",
    avatar: "М"
  }
];

const VolunteerCatalog = () => {
  // Только фильтры и модальное окно — реальное состояние
  const [filters, setFilters] = useState({
    search: '',
    skill: '',
    rating: '',
    availability: '',
    experience: ''
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);

  // Обработчик изменения фильтров
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      skill: '',
      rating: '',
      availability: '',
      experience: ''
    });
  };

  const handleViewProfile = (volunteer: Volunteer) => {
    setSelectedVolunteer(volunteer);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVolunteer(null);
  };

  // Логика фильтрации (реактивная, без мутаций)
  const filteredVolunteers = VOLUNTEERS.filter(volunteer => {
    // Поиск по имени
    if (filters.search && !volunteer.name.toLowerCase().includes(filters.search.toLowerCase())) return false;

    // Навыки
    if (filters.skill && !volunteer.skills.includes(filters.skill)) return false;

    // Рейтинг
    if (filters.rating) {
      const minRating = parseFloat(filters.rating);
      if (volunteer.rating < minRating) return false;
    }

    // Доступность
    if (filters.availability && volunteer.availability !== filters.availability) return false;

    // Опыт
    if (filters.experience) {
      const expValue = volunteer.experience;
      switch (filters.experience) {
        case 'beginner':
          if (!['3 месяца', '1 год', '2 года'].some(v => expValue.includes(v))) return false;
          break;
        case 'intermediate':
          if (!['2 года', '3 года', '4 года'].some(v => expValue.includes(v))) return false;
          break;
        case 'advanced':
          if (!['4 года', '5 лет', '6 лет и более'].some(v => expValue.includes(v))) return false;
          break;
      }
    }

    return true;
  });

  return (
    <div className="container">
      <h1 className="page-title">Каталог волонтеров</h1>
      
      {/* Filters */}
      <div className="filters">
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Поиск по имени</label>
            <input 
              type="text" 
              className="filter-input" 
              placeholder="Введите имя волонтера" 
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Навыки</label>
            <select 
              className="filter-select" 
              name="skill"
              value={filters.skill}
              onChange={handleFilterChange}
            >
              <option value="">Все навыки</option>
              <option value="Посадка">Посадка деревьев</option>
              <option value="Уход за лесом">Уход за лесом</option>
              <option value="Образование">Образование</option>
              <option value="Организация мероприятий">Организация мероприятий</option>
            </select>
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Рейтинг</label>
            <select 
              className="filter-select" 
              name="rating"
              value={filters.rating}
              onChange={handleFilterChange}
            >
              <option value="">Любой рейтинг</option>
              <option value="5">5 звезд</option>
              <option value="4">4 звезды и выше</option>
              <option value="3">3 звезды и выше</option>
            </select>
          </div>
        </div>
        
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Доступность</label>
            <select 
              className="filter-select" 
              name="availability"
              value={filters.availability}
              onChange={handleFilterChange}
            >
              <option value="">Любая доступность</option>
              <option value="weekend">Только выходные</option>
              <option value="weekdays">Только будни</option>
              <option value="anytime">Любое время</option>
            </select>
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Опыт</label>
            <select 
              className="filter-select" 
              name="experience"
              value={filters.experience}
              onChange={handleFilterChange}
            >
              <option value="">Любой опыт</option>
              <option value="beginner">Новичок</option>
              <option value="intermediate">Средний</option>
              <option value="advanced">Опытный</option>
            </select>
          </div>
        </div>
        
        <div className="filter-buttons">
          <button className="filter-btn" /* Фильтрация автоматическая */>
            Применить фильтры
          </button>
          <button className="filter-btn reset" onClick={handleResetFilters}>
            Сбросить
          </button>
        </div>
      </div>
      
      {/* Volunteer List */}
      <div className="volunteer-list">
        {filteredVolunteers.length > 0 ? (
          filteredVolunteers.map(volunteer => (
            <div key={volunteer.id} className="volunteer-card">
              <div className="card-header">
                <div className="volunteer-avatar">{volunteer.avatar}</div>
                <div className="volunteer-name">{volunteer.name}</div>
                <div className="volunteer-role">{volunteer.role}</div>
              </div>
              <div className="card-body">
                <div className="volunteer-info">
                  <div className="info-item">
                    <span className="info-label">Возраст:</span>
                    <span className="info-value">{volunteer.age} лет</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Опыт:</span>
                    <span className="info-value">{volunteer.experience}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Участий:</span>
                    <span className="info-value">{volunteer.events}</span>
                  </div>
                </div>
                
                <div className="skills">
                  {volunteer.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
                
                <div className="rating">
                  <div className="stars">
                    {'★'.repeat(Math.floor(volunteer.rating)) + '☆'.repeat(5 - Math.floor(volunteer.rating))}
                  </div>
                  <span className="rating-value">{volunteer.rating}</span>
                </div>
              </div>
              <div className="card-footer">
                <div className="availability">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                  Доступен
                </div>
                <button className="view-profile" onClick={() => handleViewProfile(volunteer)}>
                  Профиль
                </button>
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

      {/* Volunteer Detail Modal */}
      {isModalOpen && selectedVolunteer && (
        <div className="modal" id="volunteer-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Профиль волонтера</h2>
              <button className="close-modal" onClick={handleCloseModal}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="profile-header">
                <div className="profile-avatar">{selectedVolunteer.avatar}</div>
                <div className="profile-info">
                  <h2 className="profile-name">{selectedVolunteer.name}</h2>
                  <div className="profile-role">{selectedVolunteer.role}</div>
                  <div className="profile-rating">
                    <div className="stars">
                      {'★'.repeat(Math.floor(selectedVolunteer.rating)) + '☆'.repeat(5 - Math.floor(selectedVolunteer.rating))}
                    </div>
                    <span className="rating-value">{selectedVolunteer.rating} (15 отзывов)</span>
                  </div>
                  <div className="profile-skills">
                    {selectedVolunteer.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="profile-details">
                <div>
                  <div className="detail-item">
                    <div className="detail-label">Контактный email</div>
                    <div className="detail-value">anna.petrova@example.com</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Телефон</div>
                    <div className="detail-value">+7 (999) 123-45-67</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Город</div>
                    <div className="detail-value">Москва</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Дата регистрации</div>
                    <div className="detail-value">15.03.2023</div>
                  </div>
                </div>
                <div>
                  <div className="detail-item">
                    <div className="detail-label">Опыт</div>
                    <div className="detail-value">{selectedVolunteer.experience}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Участий в мероприятиях</div>
                    <div className="detail-value">{selectedVolunteer.events}</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Специализация</div>
                    <div className="detail-value">Координация и организация</div>
                  </div>
                  <div className="detail-item">
                    <div className="detail-label">Интересы</div>
                    <div className="detail-value">Экология, походы, волонтерство</div>
                  </div>
                </div>
              </div>
              
              <div className="availability-section">
                <h3 className="section-title">Доступность</h3>
                <div className="availability-grid">
                  <div className="availability-day available">Пн</div>
                  <div className="availability-day">Вт</div>
                  <div className="availability-day available">Ср</div>
                  <div className="availability-day">Чт</div>
                  <div className="availability-day available">Пт</div>
                  <div className="availability-day available">Сб</div>
                  <div className="availability-day available">Вс</div>
                </div>
              </div>
              
              <div className="events-section">
                <h3 className="section-title">История участия в мероприятиях</h3>
                <ul className="event-list">
                  <li className="event-item">
                    <div className="event-name">Посадка деревьев в парке "Сокольники"</div>
                    <div className="event-date">15.11.2025</div>
                  </li>
                  <li className="event-item">
                    <div className="event-name">Уход за молодыми деревьями</div>
                    <div className="event-date">08.11.2025</div>
                  </li>
                  <li className="event-item">
                    <div className="event-name">Образовательный лагерь "Зеленая весна"</div>
                    <div className="event-date">22.05.2025</div>
                  </li>
                  <li className="event-item">
                    <div className="event-name">Посадка деревьев в парке "Измайловский"</div>
                    <div className="event-date">10.04.2025</div>
                  </li>
                </ul>
              </div>
              
              <div className="reviews-section">
                <h3 className="section-title">Отзывы</h3>
                <ul className="review-list">
                  <li className="review-item">
                    <div className="review-rating">★★★★★</div>
                    <div className="review-text">Отличный волонтер! Всегда пунктуальна, ответственна и энергична. Отлично справляется с организационными задачами.</div>
                    <div className="review-author">Организатор мероприятия - 15.11.2025</div>
                  </li>
                  <li className="review-item">
                    <div className="review-rating">★★★★★</div>
                    <div className="review-text">Анна продемонстрировала отличные лидерские качества во время мероприятия. Спасибо за помощь!</div>
                    <div className="review-author">Организатор мероприятия - 08.11.2025</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VolunteerCatalog;