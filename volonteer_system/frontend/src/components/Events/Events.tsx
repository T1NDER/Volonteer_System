import { useState } from 'react';
import './Events.css';

interface Event {
  id: number;
  name: string;
  description: string;
  date: string;
  time: string;
  location: string;
  required_skills: string[];
  max_participants: number;
  status: 'open' | 'closed' | 'in-progress' | 'completed';
  coordinator: string;
  applications_count: number;
}

const Events = () => {
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    status: '',
    date_from: '',
    date_to: '',
    skills: ''
  });

  const events: Event[] = [
    {
      id: 1,
      name: "Посадка деревьев в парке \"Сокольники\"",
      description: "Участие в массовой посадке деревьев в парке \"Сокольники\". Нужны волонтеры для посадки молодых деревьев и ухода за уже посаженными.",
      date: "2025-11-25",
      time: "10:00",
      location: "Москва, парк \"Сокольники\"",
      required_skills: ["Посадка деревьев", "Работа в команде"],
      max_participants: 20,
      status: "open",
      coordinator: "Анна Петрова",
      applications_count: 15
    },
    {
      id: 2,
      name: "Уход за молодыми деревьями",
      description: "Уход за молодыми деревьями, посаженными в прошлом сезоне. Полив, рыхление, удаление сорняков.",
      date: "2025-11-22",
      time: "09:00",
      location: "Московская область, лесопарк \"Лосиный остров\"",
      required_skills: ["Уход за лесом", "Физическая сила"],
      max_participants: 12,
      status: "closed",
      coordinator: "Дмитрий Сидоров",
      applications_count: 12
    },
    {
      id: 3,
      name: "Образовательный лагерь \"Зеленая весна\"",
      description: "Образовательный лагерь для детей и молодежи. Проведение экологических занятий, посадка деревьев, игры на свежем воздухе.",
      date: "2025-05-15",
      time: "08:00",
      location: "Тверская область, детский лагерь \"Родник\"",
      required_skills: ["Образование", "Работа с детьми", "Организация мероприятий"],
      max_participants: 8,
      status: "in-progress",
      coordinator: "Мария Кузнецова",
      applications_count: 6
    }
  ];

  const filteredEvents = events.filter(event => {
    if (filters.search && !event.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.type) {
      const typeMap: Record<string, string[]> = {
        'planting': ['Посадка деревьев'],
        'maintenance': ['Уход за лесом'],
        'education': ['Образование'],
        'cleanup': ['Уборка территории']
      };
      const allowedSkills = typeMap[filters.type] || [];
      if (!allowedSkills.some(skill => event.required_skills.includes(skill))) return false;
    }
    if (filters.status && event.status !== filters.status) return false;
    if (filters.date_from) {
      const eventDate = new Date(event.date);
      const fromDate = new Date(filters.date_from);
      if (eventDate < fromDate) return false;
    }
    if (filters.date_to) {
      const eventDate = new Date(event.date);
      const toDate = new Date(filters.date_to);
      if (eventDate > toDate) return false;
    }
    if (filters.skills && !event.required_skills.includes(filters.skills)) return false;
    return true;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleApply = () => {
    alert('Заявка подана!');
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      <h1 className="page-title">Мероприятия</h1>
      
      {/* === ФИЛЬТРЫ — ТОЛЬКО ОДИН БЛОК === */}
      <div className="filters">
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Поиск по названию</label>
            <input 
              type="text" 
              className="filter-input" 
              placeholder="Введите название мероприятия" 
              name="search"
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Тип мероприятия</label>
            <select 
              className="filter-select" 
              name="type"
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            >
              <option value="">Все типы</option>
              <option value="planting">Посадка деревьев</option>
              <option value="maintenance">Уход за лесом</option>
              <option value="education">Образовательные</option>
              <option value="cleanup">Уборка территории</option>
            </select>
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Статус</label>
            <select 
              className="filter-select" 
              name="status"
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
            >
              <option value="">Все статусы</option>
              <option value="open">Набор открыт</option>
              <option value="closed">Набор закрыт</option>
              <option value="in-progress">В процессе</option>
              <option value="completed">Завершено</option>
            </select>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Дата начала</label>
            <input 
              type="date" 
              className="filter-input" 
              name="date_from"
              value={filters.date_from}
              onChange={(e) => setFilters(prev => ({ ...prev, date_from: e.target.value }))}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Дата окончания</label>
            <input 
              type="date" 
              className="filter-input" 
              name="date_to"
              value={filters.date_to}
              onChange={(e) => setFilters(prev => ({ ...prev, date_to: e.target.value }))}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Навыки</label>
            <select 
              className="filter-select" 
              name="skills"
              value={filters.skills}
              onChange={(e) => setFilters(prev => ({ ...prev, skills: e.target.value }))}
            >
              <option value="">Все навыки</option>
              <option value="planting">Посадка деревьев</option>
              <option value="maintenance">Уход за лесом</option>
              <option value="education">Образование</option>
              <option value="organization">Организация мероприятий</option>
            </select>
          </div>
        </div>
        
        <div className="filter-buttons">
          <button className="filter-btn">Применить фильтры</button>
          <button 
            className="filter-btn reset" 
            onClick={() => setFilters({
              search: '',
              type: '',
              status: '',
              date_from: '',
              date_to: '',
              skills: ''
            })}
          >
            Сбросить
          </button>
        </div>
      </div>
      
      {/* === СПИСОК МЕРОПРИЯТИЙ === */}
      <div className="event-list">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-header">
                <div className="event-title">{event.name}</div>
                <div className="event-date">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
                  {new Date(event.date).toLocaleDateString()} {event.time}
                </div>
                <div className="event-location">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  {event.location}
                </div>
              </div>
              <div className="event-body">
                <p className="event-description">{event.description}</p>
                <div className="event-details">
                  <div className="detail-item">
                    <span className="detail-label">Координатор:</span>
                    <span className="detail-value">{event.coordinator}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Требуется волонтеров:</span>
                    <span className="detail-value">{event.max_participants}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Заявок подано:</span>
                    <span className="detail-value">{event.applications_count}</span>
                  </div>
                </div>
                <div className="skills">
                  {event.required_skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <div className={`event-status status-${event.status}`}>
                  {event.status === 'open' && 'Набор открыт'}
                  {event.status === 'closed' && 'Набор закрыт'}
                  {event.status === 'in-progress' && 'В процессе'}
                  {event.status === 'completed' && 'Завершено'}
                </div>
                <div className="event-coordinator">
                  <div className="coordinator-avatar">{event.coordinator.charAt(0)}</div>
                  <div className="coordinator-name">{event.coordinator}</div>
                </div>
              </div>
              <div className="card-footer">
                <div className="volunteers-needed">
                  <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                  {event.status === 'open' && `${event.max_participants - event.applications_count} мест осталось`}
                  {event.status === 'closed' && 'Набор закрыт'}
                  {event.status === 'in-progress' && `${event.max_participants - event.applications_count} мест осталось`}
                  {event.status === 'completed' && 'Завершено'}
                </div>
                {/* ✅ КНОПКА "ДЕТАЛИ" РАБОТАЕТ */}
                <button className="view-details" onClick={() => handleViewDetails(event)}>
                  Детали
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

      {/* === МОДАЛЬНОЕ ОКНО === */}
      {isModalOpen && selectedEvent && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">Детали мероприятия</h2>
              <button className="close-modal" onClick={handleCloseModal}>&times;</button>
            </div>
            <div className="modal-body">
              <p><strong>{selectedEvent.name}</strong></p>
              <p>{selectedEvent.description}</p>
              <p><strong>Дата:</strong> {new Date(selectedEvent.date).toLocaleDateString()} {selectedEvent.time}</p>
              <p><strong>Место:</strong> {selectedEvent.location}</p>
              <p><strong>Координатор:</strong> {selectedEvent.coordinator}</p>
              <p><strong>Статус:</strong> 
                {selectedEvent.status === 'open' && 'Набор открыт'}
                {selectedEvent.status === 'closed' && 'Набор закрыт'}
                {selectedEvent.status === 'in-progress' && 'В процессе'}
                {selectedEvent.status === 'completed' && 'Завершено'}
              </p>
            </div>
            <div className="modal-footer">
              <button className="modal-btn modal-btn-secondary" onClick={handleCloseModal}>
                Закрыть
              </button>
              <button className="modal-btn modal-btn-primary" onClick={handleApply}>
                Подать заявку
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;