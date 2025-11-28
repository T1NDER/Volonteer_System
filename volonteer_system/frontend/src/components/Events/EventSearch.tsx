/*import React, { useState } from 'react';
import { apiService } from '../../services/api';
import EventCard from './EventCard';

const EventSearch: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [filters, setFilters] = useState({
    q: '',
    date_from: '',
    date_to: '',
    skills: '',
  });

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.searchEvents(filters);
      setEvents(data);
    } catch (err: any) {
      setError(err.message || 'Ошибка поиска');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="event-search">
      <h2>Поиск мероприятий</h2>
      <div className="search-form">
        <input
          type="text"
          name="q"
          placeholder="Поиск по названию"
          value={filters.q}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date_from"
          value={filters.date_from}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date_to"
          value={filters.date_to}
          onChange={handleChange}
        />
        <input
          type="text"
          name="skills"
          placeholder="Навыки (через запятую)"
          value={filters.skills}
          onChange={handleChange}
        />
        <button onClick={handleSearch}>Найти</button>
      </div>

      {loading && <div>Поиск...</div>}
      {error && <div className="error">{error}</div>}

      <div className="event-results">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default EventSearch;*/