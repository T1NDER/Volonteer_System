import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';
import EventCard from './EventCard';

const EventList: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await apiService.getEvents();
        setEvents(data);
      } catch (err: any) {
        setError(err.message || 'Ошибка загрузки мероприятий');
      } finally {
        setLoading(false);
      }
    };
    loadEvents();
  }, []);

  if (loading) return <div>Загрузка мероприятий...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="event-list">
      <h2>Каталог мероприятий</h2>
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
};

export default EventList;