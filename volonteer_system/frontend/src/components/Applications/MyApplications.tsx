import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';

const MyApplications: React.FC = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data = await apiService.getApplicationsHistory();
        setApplications(data);
      } catch (err: any) {
        setError(err.message || 'Ошибка загрузки заявок');
      } finally {
        setLoading(false);
      }
    };
    loadApplications();
  }, []);

  if (loading) return <div>Загрузка заявок...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="my-applications">
      <h2>Мои заявки</h2>
      {applications.length === 0 ? (
        <p>У вас пока нет заявок.</p>
      ) : (
        <ul>
          {applications.map(app => (
            <li key={app.id}>
              <strong>{app.event.name}</strong> — {app.status}
              <br />
              <small>Подано: {new Date(app.applied_at).toLocaleString()}</small>
              {app.status === 'pending' && (
                <button
                  onClick={() => {
                    if (window.confirm('Отменить заявку?')) {
                      apiService.cancelApplication(app.id)
                        .then(() => {
                          setApplications(prev => prev.filter(a => a.id !== app.id));
                          alert('Заявка отменена');
                        })
                        .catch(err => {
                          alert(err.message || 'Ошибка отмены');
                        });
                    }
                  }}
                >
                  Отменить
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyApplications;