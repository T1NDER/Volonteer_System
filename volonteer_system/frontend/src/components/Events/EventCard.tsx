import React, { useState } from 'react';
import { apiService } from '../../services/api';

interface EventCardProps {
  event: {
    id: number;
    name: string;
    description: string;
    date: string;
    time: string;
    location: string;
    required_skills: string[];
    max_participants: number;
  };
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const [applied, setApplied] = useState(false);

  const handleApply = async () => {
    try {
      await apiService.applyToEvent({ event_id: event.id });
      setApplied(true);
      alert('Заявка подана!');
    } catch (err: any) {
      alert(err.message || 'Не удалось подать заявку');
    }
  };

  return (
    <div className="event-card">
      <h3>{event.name}</h3>
      <p><strong>Дата:</strong> {new Date(event.date).toLocaleDateString()} {event.time}</p>
      <p><strong>Место:</strong> {event.location}</p>
      <p><strong>Требуемые навыки:</strong> {event.required_skills.join(', ') || 'Нет'}</p>
      <p>{event.description}</p>
      {!applied && (
        <button onClick={handleApply}>Подать заявку</button>
      )}
      {applied && <p>✅ Вы подали заявку</p>}
    </div>
  );
};

export default EventCard;