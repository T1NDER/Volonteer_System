import React, { useState } from 'react';
import './Donations.css';

interface Donation {
  id: number;
  type: 'financial' | 'material';
  title: string;
  amount?: number;
  date: string;
  category: string;
  event?: string;
  description: string;
  donorName: string;
  userId: number;
}

const Donations = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    date_from: '',
    date_to: '',
    event: ''
  });
  
  // Текущий пользователь (для примера)
  const currentUser = { id: 1 };
  
  // Статические данные для демонстрации
  const [donations, setDonations] = useState<Donation[]>([
    {
      id: 1,
      type: 'financial',
      title: "Пожертвование от Иванова Ивана",
      amount: 5000,
      date: "2025-11-15",
      category: "trees",
      event: "planting",
      description: "Пожертвование на посадку деревьев в парке \"Сокольники\".",
      donorName: "Иванов Иван",
      userId: 1
    },
    {
      id: 2,
      type: 'material',
      title: "Садовый инвентарь от ООО \"ЭкоСад\"",
      date: "2025-11-10",
      category: "equipment",
      event: "planting",
      description: "Комплект садового инвентаря для мероприятий по посадке деревьев.",
      donorName: "ООО \"ЭкоСад\"",
      userId: 2
    },
    {
      id: 3,
      type: 'financial',
      title: "Пожертвование от компании \"Зеленый мир\"",
      amount: 50000,
      date: "2025-11-05",
      category: "equipment",
      event: "education",
      description: "Финансирование закупки оборудования для образовательного лагеря.",
      donorName: "Компания \"Зеленый мир\"",
      userId: 1
    }
  ]);

  // Модальное окно
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDonation, setCurrentDonation] = useState<Donation | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Фильтрация
  const filteredDonations = donations.filter(donation => {
    // Поиск по жертвователю
    if (filters.search && !donation.donorName.toLowerCase().includes(filters.search.toLowerCase())) return false;
    
    // Категория
    if (filters.category && donation.category !== filters.category) return false;
    
    // Дата начала
    if (filters.date_from) {
      const donationDate = new Date(donation.date);
      const fromDate = new Date(filters.date_from);
      if (donationDate < fromDate) return false;
    }
    
    // Дата окончания
    if (filters.date_to) {
      const donationDate = new Date(donation.date);
      const toDate = new Date(filters.date_to);
      if (donationDate > toDate) return false;
    }
    
    // Мероприятие
    if (filters.event && donation.event !== filters.event) return false;
    
    return true;
  });

  // Обработчики
  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: '',
      date_from: '',
      date_to: '',
      event: ''
    });
  };

  const handleAddDonation = () => {
    setCurrentDonation({
      id: Date.now(),
      type: 'financial',
      title: '',
      date: new Date().toISOString().split('T')[0],
      category: '',
      description: '',
      donorName: '',
      userId: currentUser.id
    });
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleEditDonation = (donation: Donation) => {
    if (donation.userId !== currentUser.id) {
      alert('Вы не можете редактировать чужие пожертвования');
      return;
    }
    setCurrentDonation({ ...donation });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteDonation = (donation: Donation) => {
    if (donation.userId !== currentUser.id) {
      alert('Вы не можете удалять чужие пожертвования');
      return;
    }
    if (confirm('Вы уверены, что хотите удалить это пожертвование?')) {
      setDonations(prev => prev.filter(d => d.id !== donation.id));
      alert('Пожертвование удалено');
    }
  };

  const handleSaveDonation = () => {
    if (!currentDonation) return;
    
    if (isEditing) {
      // Обновление существующего пожертвования
      setDonations(prev => 
        prev.map(d => d.id === currentDonation.id ? currentDonation : d)
      );
      alert('Пожертвование обновлено');
    } else {
      // Добавление нового пожертвования
      setDonations(prev => [...prev, { ...currentDonation, id: Date.now() }]);
      alert('Пожертвование успешно добавлено!');
    }
    
    setIsModalOpen(false);
    setCurrentDonation(null);
  };

  const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (!currentDonation) return;
    
    const { name, value } = e.target;
    
    setCurrentDonation(prev => ({
      ...prev!,
      [name]: name === 'amount' ? Number(value) : value
    }));
  };

  return (
    <div className="container">
      <h1 className="page-title">Учет пожертвований</h1>
      
      {/* Filters */}
      <div className="filters">
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Поиск по жертвователю</label>
            <input 
              type="text" 
              className="filter-input" 
              placeholder="Введите имя жертвователя" 
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Категория</label>
            <select 
              className="filter-select" 
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="">Все категории</option>
              <option value="trees">Посадка деревьев</option>
              <option value="maintenance">Уход за лесом</option>
              <option value="education">Образование</option>
              <option value="equipment">Оборудование</option>
            </select>
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Дата от</label>
            <input 
              type="date" 
              className="filter-input" 
              name="date_from"
              value={filters.date_from}
              onChange={handleFilterChange}
            />
          </div>
        </div>
        
        <div className="filter-group">
          <div className="filter-item">
            <label className="filter-label">Дата до</label>
            <input 
              type="date" 
              className="filter-input" 
              name="date_to"
              value={filters.date_to}
              onChange={handleFilterChange}
            />
          </div>
          
          <div className="filter-item">
            <label className="filter-label">Мероприятие</label>
            <select 
              className="filter-select" 
              name="event"
              value={filters.event}
              onChange={handleFilterChange}
            >
              <option value="">Все мероприятия</option>
              <option value="planting">Посадка деревьев в парке "Сокольники"</option>
              <option value="maintenance">Уход за молодыми деревьями</option>
              <option value="education">Образовательный лагерь "Зеленая весна"</option>
            </select>
          </div>
          
          <button className="add-donation-btn" onClick={handleAddDonation}>
            Добавить пожертвование
          </button>
        </div>
        
        <div className="filter-buttons">
          <button className="filter-btn" onClick={() => {}}>
            Применить фильтры
          </button>
          <button className="filter-btn reset" onClick={handleResetFilters}>
            Сбросить
          </button>
        </div>
      </div>
      
      {/* Donation List */}
      <div className="donation-list">
        {filteredDonations.length > 0 ? (
          filteredDonations.map(donation => (
            <div key={donation.id} className="donation-card">
              <div className="donation-info">
                <div className="donation-type type-{donation.type}">
                  {donation.type === 'financial' ? 'Финансовое' : 'Материальное'}
                </div>
                <div className="donation-title">{donation.title}</div>
                <div className="donation-details">
                  {donation.amount && (
                    <div className="detail-item">
                      <span className="detail-label">Сумма</span>
                      <span className="detail-value">{donation.amount.toLocaleString()} ₽</span>
                    </div>
                  )}
                  <div className="detail-item">
                    <span className="detail-label">Дата</span>
                    <span className="detail-value">{new Date(donation.date).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Категория</span>
                    <span className="detail-value">
                      {donation.category === 'trees' && 'Посадка деревьев'}
                      {donation.category === 'maintenance' && 'Уход за лесом'}
                      {donation.category === 'education' && 'Образование'}
                      {donation.category === 'equipment' && 'Оборудование'}
                    </span>
                  </div>
                  {donation.event && (
                    <div className="detail-item">
                      <span className="detail-label">Мероприятие</span>
                      <span className="detail-value">
                        {donation.event === 'planting' && 'Посадка в Сокольниках'}
                        {donation.event === 'maintenance' && 'Уход за молодыми деревьями'}
                        {donation.event === 'education' && 'Образовательный лагерь'}
                      </span>
                    </div>
                  )}
                </div>
                <div className="donation-description">{donation.description}</div>
              </div>
              <div className="donation-actions">
                {donation.userId === currentUser.id && (
                  <>
                    <button className="action-btn" onClick={() => handleEditDonation(donation)}>
                      Изменить
                    </button>
                    <button className="action-btn" onClick={() => handleDeleteDonation(donation)}>
                      Удалить
                    </button>
                  </>
                )}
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

      {/* Add/Edit Donation Modal */}
      {isModalOpen && currentDonation && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">
                {isEditing ? 'Изменить пожертвование' : 'Добавить пожертвование'}
              </h2>
              <button className="close-modal" onClick={() => setIsModalOpen(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Тип пожертвования</label>
                <select 
                  className="form-select" 
                  name="type"
                  value={currentDonation.type}
                  onChange={handleModalChange}
                >
                  <option value="financial">Финансовое</option>
                  <option value="material">Материальное</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Название/описание</label>
                <input 
                  type="text" 
                  className="form-input" 
                  name="title"
                  value={currentDonation.title}
                  onChange={handleModalChange}
                  placeholder="Введите название или краткое описание" 
                />
              </div>
              
              {currentDonation.type === 'financial' && (
                <div className="form-group">
                  <label className="form-label">Сумма</label>
                  <input 
                    type="number" 
                    className="form-input" 
                    name="amount"
                    value={currentDonation.amount || ''}
                    onChange={handleModalChange}
                    placeholder="Введите сумму"
                  />
                </div>
              )}
              
              <div className="form-group">
                <label className="form-label">Категория</label>
                <select 
                  className="form-select" 
                  name="category"
                  value={currentDonation.category}
                  onChange={handleModalChange}
                >
                  <option value="trees">Посадка деревьев</option>
                  <option value="maintenance">Уход за лесом</option>
                  <option value="education">Образование</option>
                  <option value="equipment">Оборудование</option>
                  <option value="other">Другое</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Мероприятие (если применимо)</label>
                <select 
                  className="form-select" 
                  name="event"
                  value={currentDonation.event || ''}
                  onChange={handleModalChange}
                >
                  <option value="">Не привязано к мероприятию</option>
                  <option value="planting">Посадка деревьев в парке "Сокольники"</option>
                  <option value="maintenance">Уход за молодыми деревьями</option>
                  <option value="education">Образовательный лагерь "Зеленая весна"</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Дата поступления</label>
                <input 
                  type="date" 
                  className="form-input" 
                  name="date"
                  value={currentDonation.date}
                  onChange={handleModalChange}
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Описание</label>
                <textarea 
                  className="form-textarea" 
                  name="description"
                  value={currentDonation.description}
                  onChange={handleModalChange}
                  placeholder="Подробное описание пожертвования"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Имя жертвователя</label>
                <input 
                  type="text" 
                  className="form-input" 
                  name="donorName"
                  value={currentDonation.donorName}
                  onChange={handleModalChange}
                  placeholder="Введите имя или название организации" 
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn modal-btn-secondary" onClick={() => setIsModalOpen(false)}>
                Отмена
              </button>
              <button className="modal-btn modal-btn-primary" onClick={handleSaveDonation}>
                {isEditing ? 'Сохранить изменения' : 'Сохранить'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donations;