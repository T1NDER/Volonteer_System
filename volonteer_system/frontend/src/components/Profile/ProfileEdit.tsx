import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';

const ProfileEdit: React.FC = () => {
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    skills: [] as string[],
    availability: {} as Record<string, string>,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await apiService.getProfile();
        setProfile({
          first_name: data.first_name || '',
          last_name: data.last_name || '',
          phone: data.phone || '',
          skills: data.skills || [],
          availability: data.availability || {},
        });
      } catch (err: any) {
        setError(err.message || 'Ошибка загрузки профиля');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSkillsChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const skills = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
    setProfile(prev => ({ ...prev, skills }));
  };

  const handleAvailabilityChange = (day: string, time: string) => {
    setProfile(prev => ({
      ...prev,
      availability: { ...prev.availability, [day]: time },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.updateProfile(profile);
      setSuccess('Профиль успешно обновлен!');
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Ошибка сохранения профиля');
      setSuccess(null);
    }
  };

  if (loading) return <div>Загрузка...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="profile-edit">
      <h2>Редактировать профиль</h2>
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Имя:</label>
          <input
            type="text"
            name="first_name"
            value={profile.first_name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Фамилия:</label>
          <input
            type="text"
            name="last_name"
            value={profile.last_name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Телефон:</label>
          <input
            type="tel"
            name="phone"
            value={profile.phone}
            onChange={handleChange}
          />
        </div>
        <div className="skills-field">
          <label className="skills-label">Навыки (через запятую):</label>
          <textarea
            className="skills-input"
            value={profile.skills.join(', ')}
            onChange={handleSkillsChange}
            placeholder="Python, Волонтёрство"
          />
        </div>
        <div className="availability-group">
          <label>Доступность:</label>
          {['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'].map(day => (
            <div key={day} className="availability-row">
              <span className="availability-day">{day}:</span>
              <input
                type="text"
                value={profile.availability[day] || ''}
                onChange={(e) => handleAvailabilityChange(day, e.target.value)}
                placeholder="например: 18:00-20:00"
                className="availability-time"
              />
            </div>
          ))}
        </div>
        <button type="submit">Сохранить</button>
      </form>
    </div>
  );
};

export default ProfileEdit;