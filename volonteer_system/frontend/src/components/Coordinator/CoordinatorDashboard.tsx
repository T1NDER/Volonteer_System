// src/components/Coordinator/CoordinatorDashboard.tsx
import React, { useState, useEffect } from "react";
import { apiService } from "../../services/api";
import type { EventType, Report, Application, User } from "../../services/api";
import "./CoordinatorDashboard.css";

interface VolunteerData extends User {
  application_status?: string;
  attendance?: boolean;
  applied_at?: string;
}

const CoordinatorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("events");
  const [events, setEvents] = useState<EventType[]>([]);
  const [allEvents, setAllEvents] = useState<EventType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Модальные окна
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showApplicationsModal, setShowApplicationsModal] = useState(false);
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showCreateReportModal, setShowCreateReportModal] = useState(false);
  const [showVolunteersModal, setShowVolunteersModal] = useState(false);
  const [showVolunteerEventsModal, setShowVolunteerEventsModal] = useState(false);
  const [showStatisticsModal, setShowStatisticsModal] = useState(false);

  // Данные для создания/редактирования
  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    location: "",
    required_skills: "",
    max_participants: "0"
  });

  // Текущее мероприятие для редактирования/заявок
  const [currentEvent, setCurrentEvent] = useState<EventType | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [volunteers, setVolunteers] = useState<VolunteerData[]>([]);

  // Данные для создания отчета
  const [newReport, setNewReport] = useState({
    title: "",
    description: "",
    trees_planted: "",
    participants_count: ""
  });

  // Фильтры и поиск
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      // ✅ УДАЛЕН ВЫЗОВ apiService.searchEvents({})
      const myEvents = await apiService.getEvents();
      setEvents(myEvents);
      setAllEvents(myEvents); // У координатора "все мероприятия" = его мероприятия

      // Загрузка всех волонтеров
      const usersData = await apiService.getUsers();
      const filteredVolunteers = usersData.filter((user: User) => user.role === "volunteer");
      setVolunteers(filteredVolunteers);
    } catch (err: any) {
      console.error("Ошибка загрузки данных:", err);
      setError(err.message || "Не удалось загрузить данные");
    } finally {
      setLoading(false);
    }
  };

  const loadEventApplications = async (eventId: number) => {
    try {
      const applicationsData = await apiService.getEventApplications(eventId);
      setApplications(applicationsData);
      return applicationsData;
    } catch (err: any) {
      console.error("Ошибка загрузки заявок:", err);
      alert("Не удалось загрузить заявки: " + (err.message || "Неизвестная ошибка"));
      return [];
    }
  };

  const loadEventReports = async (eventId: number) => {
    try {
      const reportsData = await apiService.getEventReports(eventId);
      setReports(reportsData);
    } catch (err: any) {
      console.error("Ошибка загрузки отчетов:", err);
      alert("Не удалось загрузить отчеты: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const loadEventVolunteers = async (eventId: number) => {
    try {
      const applicationsData = await loadEventApplications(eventId);
      const volunteerIds = applicationsData
        .filter(app => app.status === 'approved')
        .map(app => app.user.id);

      if (volunteerIds.length > 0) {
        const volunteersData = await Promise.all(
          volunteerIds.map(async (userId) => {
            const userData = await apiService.getUserById(userId);
            const app = applicationsData.find(a => a.user.id === userId);
            return {
              ...userData,
              application_status: app?.status,
              attendance: app?.attendance,
              applied_at: app?.applied_at
            };
          })
        );
        setVolunteers(volunteersData.filter(Boolean) as VolunteerData[]);
      } else {
        setVolunteers([]);
      }
    } catch (err: any) {
      console.error("Ошибка загрузки волонтеров:", err);
      alert("Не удалось загрузить список волонтеров: " + (err.message || "Неизвестная ошибка"));
    }
  };

  // Обработчики модальных окон
  const handleCreateEvent = () => {
    setNewEvent({
      name: "",
      description: "",
      date: "",
      time: "",
      location: "",
      required_skills: "",
      max_participants: "0"
    });
    setShowCreateModal(true);
  };

  const handleEditEvent = (event: EventType) => {
    setCurrentEvent(event);
    setNewEvent({
      name: event.name,
      description: event.description || "",
      date: event.date,
      time: event.time,
      location: event.location,
      required_skills: event.required_skills?.join(", ") || "",
      max_participants: event.max_participants.toString()
    });
    setShowEditModal(true);
  };

  const handleViewApplications = async (event: EventType) => {
    setCurrentEvent(event);
    await loadEventApplications(event.id);
    setShowApplicationsModal(true);
  };

  const handleViewReports = async (event: EventType) => {
    setCurrentEvent(event);
    await loadEventReports(event.id);
    setShowReportsModal(true);
  };

  const handleCreateReport = (event: EventType) => {
    setCurrentEvent(event);
    setNewReport({
      title: `Отчет по мероприятию "${event.name}"`,
      description: "",
      trees_planted: "",
      participants_count: ""
    });
    setShowCreateReportModal(true);
  };

  const handleViewVolunteers = async (event: EventType) => {
    setCurrentEvent(event);
    await loadEventVolunteers(event.id);
    setShowVolunteersModal(true);
  };

  const handleViewVolunteerEvents = () => {
    setShowVolunteerEventsModal(true);
  };

  const handleViewStatistics = () => {
    setShowStatisticsModal(true);
  };

  const handleDeleteEvent = async (eventId: number) => {
    if (!window.confirm("Удалить мероприятие? Все связанные данные будут удалены.")) return;
    try {
      await apiService.deleteEvent(eventId);
      setEvents(events.filter((e) => e.id !== eventId));
      setAllEvents(allEvents.filter((e) => e.id !== eventId));
      alert("Мероприятие успешно удалено");
    } catch (err: any) {
      console.error("Ошибка удаления мероприятия:", err);
      alert("Ошибка удаления: " + (err.message || "Не удалось удалить мероприятие"));
    }
  };

  const handleVolunteerApply = async (eventId: number) => {
    try {
      await apiService.applyToEvent({ event_id: eventId });
      alert("Заявка успешно подана. Ожидайте одобрения координатора.");
    } catch (err: any) {
      alert("Ошибка подачи заявки: " + (err.message || "Не удалось подать заявку"));
    }
  };

  // Обработчики форм
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewEvent(prev => ({ ...prev, [name]: value }));
  };

  const handleReportInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewReport(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.name || !newEvent.date || !newEvent.time || !newEvent.location || !newEvent.max_participants) {
      alert("Заполните все обязательные поля");
      return;
    }
    try {
      const skills = newEvent.required_skills
        ? newEvent.required_skills.split(",").map(skill => skill.trim()).filter(skill => skill !== "")
        : [];
      const maxParticipants = parseInt(newEvent.max_participants);
      if (isNaN(maxParticipants) || maxParticipants <= 0) {
        alert("Максимальное количество участников должно быть положительным числом");
        return;
      }
      const createdEvent = await apiService.createEvent({
        name: newEvent.name,
        description: newEvent.description,
        date: newEvent.date,
        time: newEvent.time,
        location: newEvent.location,
        required_skills: skills,
        max_participants: maxParticipants
      });
      setEvents([...events, createdEvent]);
      setAllEvents([...allEvents, createdEvent]);
      setShowCreateModal(false);
      await loadEventVolunteers(createdEvent.id);
      alert("Мероприятие успешно создано");
    } catch (err: any) {
      alert("Ошибка при создании мероприятия: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent) return;
    if (!newEvent.name || !newEvent.date || !newEvent.time || !newEvent.location || !newEvent.max_participants) {
      alert("Заполните все обязательные поля");
      return;
    }
    try {
      const skills = newEvent.required_skills
        ? newEvent.required_skills.split(",").map(skill => skill.trim()).filter(skill => skill !== "")
        : [];
      const maxParticipants = parseInt(newEvent.max_participants);
      if (isNaN(maxParticipants) || maxParticipants <= 0) {
        alert("Максимальное количество участников должно быть положительным числом");
        return;
      }
      const updatedEvent = await apiService.updateEvent(currentEvent.id, {
        name: newEvent.name,
        description: newEvent.description,
        date: newEvent.date,
        time: newEvent.time,
        location: newEvent.location,
        required_skills: skills,
        max_participants: maxParticipants
      });
      setEvents(events.map(event => event.id === currentEvent.id ? updatedEvent : event));
      setAllEvents(allEvents.map(event => event.id === currentEvent.id ? updatedEvent : event));
      setShowEditModal(false);
      alert("Мероприятие успешно обновлено");
    } catch (err: any) {
      alert("Ошибка при обновлении мероприятия: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const handleApplicationStatus = async (applicationId: number, status: string) => {
    try {
      if (!currentEvent) return;
      await apiService.setApplicationStatus(applicationId, status, currentEvent.id);
      const updatedApplications = applications.map(app =>
        app.id === applicationId ? { ...app, status: status as "pending" | "approved" | "rejected" } : app
      );
      setApplications(updatedApplications);
      if (status === 'approved' || status === 'rejected') {
        await loadEventVolunteers(currentEvent.id);
      }
      alert("Статус заявки успешно обновлен");
    } catch (err: any) {
      alert("Ошибка при обновлении статуса заявки: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const handleAttendanceToggle = async (applicationId: number, attendance: boolean) => {
    try {
      if (!currentEvent) return;
      await apiService.markAttendance(applicationId, currentEvent.id, !attendance);
      const updatedApplications = applications.map(app =>
        app.id === applicationId ? { ...app, attendance: !attendance } : app
      );
      setApplications(updatedApplications);
      await loadEventVolunteers(currentEvent.id);
      alert(`Статус присутствия успешно ${!attendance ? 'отмечен' : 'снят'}`);
    } catch (err: any) {
      alert("Ошибка при обновлении статуса присутствия: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const handleCreateReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentEvent) return;
    if (!newReport.title || !newReport.description) {
      alert("Заполните обязательные поля: название и описание");
      return;
    }
    try {
      const treesPlanted = newReport.trees_planted ? parseInt(newReport.trees_planted) : 0;
      const participantsCount = newReport.participants_count ? parseInt(newReport.participants_count) : 0;
      if (treesPlanted < 0 || participantsCount < 0) {
        alert("Количество посаженных деревьев и участников должно быть неотрицательным");
        return;
      }
      const reportData = {
        title: newReport.title,
        description: newReport.description,
        event: currentEvent.id,
        trees_planted: treesPlanted || 0,
        participants_count: participantsCount || 0
      };
      await apiService.createReport(reportData);
      await loadEventReports(currentEvent.id);
      setShowCreateReportModal(false);
      alert("Отчет успешно создан");
    } catch (err: any) {
      alert("Ошибка при создании отчета: " + (err.message || "Неизвестная ошибка"));
    }
  };

  const filteredEvents = allEvents.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Загрузка данных...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Ошибка загрузки</h2>
        <p>{error}</p>
        <button onClick={loadData} className="retry-button">
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="coordinator-dashboard">
      <h1>Панель координатора</h1>
      {/* Навигация по вкладкам */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === "events" ? "active" : ""}`}
          onClick={() => setActiveTab("events")}
        >
          Мои мероприятия
        </button>
        <button 
          className={`tab-button ${activeTab === "all-events" ? "active" : ""}`}
          onClick={() => setActiveTab("all-events")}
        >
          Все мероприятия
        </button>
        <button 
          className={`tab-button ${activeTab === "volunteers" ? "active" : ""}`}
          onClick={() => setActiveTab("volunteers")}
        >
          Волонтеры
        </button>
        <button 
          className={`tab-button ${activeTab === "statistics" ? "active" : ""}`}
          onClick={() => setActiveTab("statistics")}
        >
          Статистика
        </button>
        <button 
          className={`tab-button ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          Отчеты
        </button>
      </div>

      {/* Вкладка: Мои мероприятия */}
      {activeTab === "events" && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Мои мероприятия</h2>
            <button className="btn-primary" onClick={handleCreateEvent}>
              Создать мероприятие
            </button>
          </div>
          {events.length === 0 ? (
            <div className="no-events">
              <p>У вас пока нет созданных мероприятий.</p>
              <button className="btn-secondary" onClick={handleCreateEvent}>
                Создать первое мероприятие
              </button>
            </div>
          ) : (
            <div className="events-grid">
              {events.map((event) => (
                <div key={event.id} className="event-card">
                  <h3 className="event-title">{event.name}</h3>
                  <div className="event-details">
                    <p><strong>Дата:</strong> {new Date(event.date).toLocaleDateString()}</p>
                    <p><strong>Время:</strong> {event.time}</p>
                    <p><strong>Место:</strong> {event.location}</p>
                    <p><strong>Макс. участников:</strong> {event.max_participants}</p>
                    {event.required_skills && event.required_skills.length > 0 && (
                      <p><strong>Требуемые навыки:</strong> {event.required_skills.join(", ")}</p>
                    )}
                  </div>
                  <div className="event-actions">
                    <button
                      className="btn-secondary"
                      onClick={() => handleEditEvent(event)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="btn-danger"
                      onClick={() => handleDeleteEvent(event.id)}
                    >
                      Удалить
                    </button>
                  </div>
                  <div className="event-extra-actions">
                    <button
                      className="btn-outline"
                      onClick={() => handleViewApplications(event)}
                    >
                      Заявки ({applications.filter(a => a.event?.id === event.id).length || 0})
                    </button>
                    <button
                      className="btn-outline"
                      onClick={() => handleViewVolunteers(event)}
                    >
                      Волонтеры
                    </button>
                    {reports.length > 0 && (
                      <button
                        className="btn-outline"
                        onClick={() => handleViewReports(event)}
                      >
                        Отчеты
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Вкладка: Все мероприятия */}
      {activeTab === "all-events" && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Все мероприятия</h2>
            <div className="search-filter">
              <input
                type="text"
                placeholder="Поиск мероприятий..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">Все</option>
                <option value="upcoming">Предстоящие</option>
                <option value="past">Прошедшие</option>
              </select>
            </div>
          </div>
          {filteredEvents.length === 0 ? (
            <div className="no-events">
              <p>Нет мероприятий, соответствующих вашему запросу.</p>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map((event) => {
                const isMyEvent = events.some(e => e.id === event.id);
                const today = new Date();
                const eventDate = new Date(event.date);
                const isPast = eventDate < today;
                return (
                  <div key={event.id} className={`event-card ${isPast ? 'past-event' : ''}`}>
                    <div className="event-badge">
                      {isMyEvent && <span className="my-event-badge">Моё мероприятие</span>}
                      {isPast && <span className="past-event-badge">Прошло</span>}
                    </div>
                    <h3 className="event-title">{event.name}</h3>
                    <div className="event-details">
                      <p><strong>Дата:</strong> {new Date(event.date).toLocaleDateString()}</p>
                      <p><strong>Время:</strong> {event.time}</p>
                      <p><strong>Место:</strong> {event.location}</p>
                      <p><strong>Макс. участников:</strong> {event.max_participants}</p>
                      {event.required_skills && event.required_skills.length > 0 && (
                        <p><strong>Требуемые навыки:</strong> {event.required_skills.join(", ")}</p>
                      )}
                    </div>
                    <div className="event-actions">
                      {isMyEvent ? (
                        <button
                          className="btn-secondary"
                          onClick={() => handleEditEvent(event)}
                        >
                          Управление
                        </button>
                      ) : (
                        <button
                          className="btn-primary"
                          onClick={() => handleVolunteerApply(event.id)}
                          disabled={isPast}
                        >
                          {isPast ? "Мероприятие прошло" : "Подать заявку"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Вкладка: Волонтеры */}
      {activeTab === "volunteers" && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Список волонтеров</h2>
            <button className="btn-outline" onClick={handleViewVolunteerEvents}>
              Мои мероприятия с волонтерами
            </button>
          </div>
          {volunteers.length === 0 ? (
            <div className="no-volunteers">
              <p>Нет волонтеров для отображения.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="volunteers-table">
                <thead>
                  <tr>
                    <th>Имя</th>
                    <th>Навыки</th>
                    <th>Контакты</th>
                    <th>Мероприятия</th>
                  </tr>
                </thead>
                <tbody>
                  {volunteers.map((volunteer) => (
                    <tr key={volunteer.id}>
                      <td>
                        <strong>{volunteer.first_name} {volunteer.last_name}</strong>
                        <br />
                        <span className="volunteer-email">{volunteer.email}</span>
                      </td>
                      <td>
                        {volunteer.skills && volunteer.skills.length > 0 
                          ? volunteer.skills.join(", ") 
                          : "Нет указанных навыков"}
                      </td>
                      <td>
                        {volunteer.phone && <div>Тел: {volunteer.phone}</div>}
                        <div>Регистрация: {new Date(volunteer.date_joined).toLocaleDateString()}</div>
                      </td>
                      <td>
                        <button 
                          className="btn-small btn-outline"
                          onClick={() => {
                            alert(`Просмотр мероприятий волонтера ${volunteer.first_name}`);
                          }}
                        >
                          Посмотреть
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Вкладка: Статистика */}
      {activeTab === "statistics" && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Статистика по мероприятиям</h2>
            <button className="btn-outline" onClick={handleViewStatistics}>
              Подробная статистика
            </button>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{events.length}</div>
              <div className="stat-label">Мероприятий создано</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {events.reduce((total, event) => {
                  const eventApplications = applications.filter(a => a.event?.id === event.id);
                  return total + eventApplications.filter(a => a.status === 'approved').length;
                }, 0)}
              </div>
              <div className="stat-label">Всего волонтеров</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {events.reduce((total, event) => {
                  const eventApplications = applications.filter(a => a.event?.id === event.id);
                  return total + eventApplications.filter(a => a.attendance).length;
                }, 0)}
              </div>
              <div className="stat-label">Посетили мероприятия</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {reports.reduce((total, report) => total + (report.trees_planted || 0), 0)}
              </div>
              <div className="stat-label">Посажено деревьев</div>
            </div>
          </div>
          <div className="chart-container">
            <h3>Участие по месяцам</h3>
            <div className="chart-placeholder">
              <p>График статистики будет здесь</p>
            </div>
          </div>
        </div>
      )}

      {/* Вкладка: Отчеты */}
      {activeTab === "reports" && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Все отчеты</h2>
            <button className="btn-primary" onClick={() => {
              if (events.length > 0) {
                setCurrentEvent(events[0]);
                handleCreateReport(events[0]);
              } else {
                alert("Сначала создайте мероприятие");
              }
            }}>
              Создать отчет
            </button>
          </div>
          {reports.length === 0 && events.length === 0 ? (
            <div className="no-reports">
              <p>У вас пока нет мероприятий и отчетов.</p>
              <button className="btn-secondary" onClick={handleCreateEvent}>
                Создать мероприятие
              </button>
            </div>
          ) : reports.length === 0 ? (
            <div className="no-reports">
              <p>По вашим мероприятиям еще нет отчетов.</p>
              <button className="btn-secondary" onClick={() => handleCreateReport(events[0])}>
                Создать первый отчет
              </button>
            </div>
          ) : (
            <div className="reports-grid">
              {reports.map((report) => (
                <div key={report.id} className="report-card">
                  <h3>{report.title}</h3>
                  <p><strong>Мероприятие:</strong> {report.event.name}</p>
                  <p><strong>Дата:</strong> {new Date(report.created_at).toLocaleDateString()}</p>
                  <p><strong>Автор:</strong> {report.created_by.first_name} {report.created_by.last_name}</p>
                  {report.trees_planted && (
                    <p><strong>Посажено деревьев:</strong> {report.trees_planted}</p>
                  )}
                  {report.participants_count && (
                    <p><strong>Участников:</strong> {report.participants_count}</p>
                  )}
                  <div className="report-description">
                    <p>{report.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* === Модальные окна (без изменений) === */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Создать мероприятие</h2>
            <form onSubmit={handleCreateSubmit}>
              <div className="form-group">
                <label htmlFor="name">Название*</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={newEvent.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Описание</label>
                <textarea
                  id="description"
                  name="description"
                  value={newEvent.description}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Дата*</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={newEvent.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Время*</label>
                  <input
                    id="time"
                    type="time"
                    name="time"
                    value={newEvent.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="location">Место проведения*</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={newEvent.location}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="required_skills">Требуемые навыки (через запятую)</label>
                <input
                  id="required_skills"
                  type="text"
                  name="required_skills"
                  value={newEvent.required_skills}
                  onChange={handleInputChange}
                  placeholder="Физическая подготовка, работа с лопатой"
                />
              </div>
              <div className="form-group">
                <label htmlFor="max_participants">Макс. участников*</label>
                <input
                  id="max_participants"
                  type="number"
                  name="max_participants"
                  value={newEvent.max_participants}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Создать
                </button>
                <button type="button" onClick={() => setShowCreateModal(false)} className="btn-secondary">
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && currentEvent && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Редактировать мероприятие</h2>
            <form onSubmit={handleEditSubmit}>
              <div className="form-group">
                <label htmlFor="name">Название*</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={newEvent.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Описание</label>
                <textarea
                  id="description"
                  name="description"
                  value={newEvent.description}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="date">Дата*</label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    value={newEvent.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="time">Время*</label>
                  <input
                    id="time"
                    type="time"
                    name="time"
                    value={newEvent.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="location">Место проведения*</label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={newEvent.location}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="required_skills">Требуемые навыки (через запятую)</label>
                <input
                  id="required_skills"
                  type="text"
                  name="required_skills"
                  value={newEvent.required_skills}
                  onChange={handleInputChange}
                  placeholder="Физическая подготовка, работа с лопатой"
                />
              </div>
              <div className="form-group">
                <label htmlFor="max_participants">Макс. участников*</label>
                <input
                  id="max_participants"
                  type="number"
                  name="max_participants"
                  value={newEvent.max_participants}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Сохранить
                </button>
                <button type="button" onClick={() => setShowEditModal(false)} className="btn-secondary">
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showApplicationsModal && currentEvent && (
        <div className="modal-overlay">
          <div className="modal-content wide-modal">
            <h2>Заявки на мероприятие: {currentEvent.name}</h2>
            <div className="applications-container">
              {applications.length === 0 ? (
                <p className="no-applications">Нет заявок на это мероприятие</p>
              ) : (
                <div className="table-container">
                  <table className="applications-table">
                    <thead>
                      <tr>
                        <th>Имя волонтера</th>
                        <th>Почта</th>
                        <th>Статус</th>
                        <th>Дата подачи</th>
                        <th>Присутствие</th>
                        <th>Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app.id}>
                          <td>{app.user.first_name} {app.user.last_name}</td>
                          <td>{app.user.email}</td>
                          <td>
                            <span className={`status-badge ${app.status}`}>
                              {app.status === 'pending' ? 'Ожидает' : 
                               app.status === 'approved' ? 'Одобрено' : 'Отклонено'}
                            </span>
                          </td>
                          <td>{new Date(app.applied_at).toLocaleDateString()}</td>
                          <td>
                            <label className="attendance-toggle">
                              <input
                                type="checkbox"
                                checked={app.attendance || false}
                                onChange={() => handleAttendanceToggle(app.id, app.attendance || false)}
                              />
                              <span>Присутствовал</span>
                            </label>
                          </td>
                          <td className="action-cell">
                            {app.status === 'pending' && (
                              <>
                                <button 
                                  className="btn-small btn-success" 
                                  onClick={() => handleApplicationStatus(app.id, 'approved')}
                                >
                                  Одобрить
                                </button>
                                <button 
                                  className="btn-small btn-danger" 
                                  onClick={() => handleApplicationStatus(app.id, 'rejected')}
                                >
                                  Отклонить
                                </button>
                              </>
                            )}
                            {app.status === 'approved' && (
                              <button 
                                className="btn-small btn-warning" 
                                onClick={() => handleApplicationStatus(app.id, 'rejected')}
                              >
                                Отменить одобрение
                              </button>
                            )}
                            {app.status === 'rejected' && (
                              <button 
                                className="btn-small btn-info" 
                                onClick={() => handleApplicationStatus(app.id, 'approved')}
                              >
                                Повторно одобрить
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowApplicationsModal(false)} className="btn-secondary">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {showReportsModal && currentEvent && (
        <div className="modal-overlay">
          <div className="modal-content wide-modal">
            <h2>Отчеты по мероприятию: {currentEvent.name}</h2>
            <div className="reports-container">
              {reports.length === 0 ? (
                <div className="no-reports">
                  <p>Нет отчетов по этому мероприятию</p>
                  <button 
                    className="btn-primary" 
                    onClick={() => {
                      setShowReportsModal(false);
                      handleCreateReport(currentEvent);
                    }}
                  >
                    Создать первый отчет
                  </button>
                </div>
              ) : (
                <div className="reports-list">
                  {reports.map((report) => (
                    <div key={report.id} className="report-card">
                      <h3>{report.title}</h3>
                      <p><strong>Дата создания:</strong> {new Date(report.created_at).toLocaleDateString()}</p>
                      <p><strong>Автор:</strong> {report.created_by.first_name} {report.created_by.last_name}</p>
                      {report.trees_planted && (
                        <p><strong>Посажено деревьев:</strong> {report.trees_planted}</p>
                      )}
                      {report.participants_count && (
                        <p><strong>Количество участников:</strong> {report.participants_count}</p>
                      )}
                      <div className="report-description">
                        <p>{report.description}</p>
                      </div>
                      {report.photos && report.photos.length > 0 && (
                        <div className="report-photos">
                          <h4>Фотографии:</h4>
                          <div className="photos-grid">
                            {report.photos.map((photo, index) => (
                              <img 
                                key={index} 
                                src={photo} 
                                alt={`Фото ${index + 1}`} 
                                className="report-photo"
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button 
                className="btn-primary"
                onClick={() => handleCreateReport(currentEvent)}
              >
                Создать новый отчет
              </button>
              <button onClick={() => setShowReportsModal(false)} className="btn-secondary">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {showCreateReportModal && currentEvent && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Создать отчет по мероприятию: {currentEvent.name}</h2>
            <form onSubmit={handleCreateReportSubmit}>
              <div className="form-group">
                <label htmlFor="title">Название отчета*</label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={newReport.title}
                  onChange={handleReportInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="description">Описание*</label>
                <textarea
                  id="description"
                  name="description"
                  value={newReport.description}
                  onChange={handleReportInputChange}
                  rows={4}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="participants_count">Количество участников</label>
                  <input
                    id="participants_count"
                    type="number"
                    name="participants_count"
                    value={newReport.participants_count}
                    onChange={handleReportInputChange}
                    min="0"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Фотографии (опционально)</label>
                <div className="file-upload">
                  <input 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    style={{ display: 'none' }}
                    id="report-photos"
                  />
                  <label htmlFor="report-photos" className="file-upload-btn">
                    Выбрать фотографии
                  </label>
                  <p className="file-upload-hint">Можно загрузить до 5 фотографий</p>
                </div>
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Создать отчет
                </button>
                <button type="button" onClick={() => setShowCreateReportModal(false)} className="btn-secondary">
                  Отмена
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showVolunteersModal && currentEvent && (
        <div className="modal-overlay">
          <div className="modal-content wide-modal">
            <h2>Волонтеры мероприятия: {currentEvent.name}</h2>
            <div className="volunteers-container">
              {volunteers.length === 0 ? (
                <p className="no-volunteers">Нет одобренных волонтеров на это мероприятие</p>
              ) : (
                <div className="table-container">
                  <table className="volunteers-table">
                    <thead>
                      <tr>
                        <th>Имя</th>
                        <th>Навыки</th>
                        <th>Контакты</th>
                        <th>Статус</th>
                        <th>Присутствие</th>
                      </tr>
                    </thead>
                    <tbody>
                      {volunteers.map((volunteer) => {
                        const application = applications.find(a => a.user.id === volunteer.id);
                        return (
                          <tr key={volunteer.id}>
                            <td>
                              <strong>{volunteer.first_name} {volunteer.last_name}</strong>
                              <br />
                              <span className="volunteer-email">{volunteer.email}</span>
                            </td>
                            <td>
                              {volunteer.skills && volunteer.skills.length > 0 
                                ? volunteer.skills.join(", ") 
                                : "Нет указанных навыков"}
                            </td>
                            <td>
                              {volunteer.phone && <div>Тел: {volunteer.phone}</div>}
                            </td>
                            <td>
                              <span className={`status-badge ${application?.status}`}>
                                {application?.status === 'pending' ? 'Ожидает' : 
                                 application?.status === 'approved' ? 'Одобрено' : 'Отклонено'}
                              </span>
                            </td>
                            <td>
                              <label className="attendance-toggle">
                                <input
                                  type="checkbox"
                                  checked={application?.attendance || false}
                                  onChange={() => handleAttendanceToggle(application!.id, application!.attendance || false)}
                                />
                                <span>Присутствовал</span>
                              </label>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowVolunteersModal(false)} className="btn-secondary">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {showVolunteerEventsModal && (
        <div className="modal-overlay">
          <div className="modal-content wide-modal">
            <h2>Мои мероприятия с волонтерами</h2>
            <div className="events-with-volunteers">
              {events.map((event) => (
                <div key={event.id} className="event-with-volunteers">
                  <h3>{event.name}</h3>
                  <p><strong>Дата:</strong> {new Date(event.date).toLocaleDateString()}</p>
                  <button 
                    className="btn-secondary"
                    onClick={() => {
                      handleViewVolunteers(event);
                      setShowVolunteerEventsModal(false);
                    }}
                  >
                    Посмотреть волонтеров
                  </button>
                </div>
              ))}
              {events.length === 0 && (
                <p>У вас пока нет мероприятий с волонтерами</p>
              )}
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowVolunteerEventsModal(false)} className="btn-secondary">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {showStatisticsModal && (
        <div className="modal-overlay">
          <div className="modal-content wide-modal">
            <h2>Подробная статистика</h2>
            <div className="statistics-details">
              <div className="stats-section">
                <h3>По мероприятиям</h3>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">{events.length}</div>
                    <div className="stat-label">Всего мероприятий</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {events.filter(e => new Date(e.date) > new Date()).length}
                    </div>
                    <div className="stat-label">Предстоящих</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {events.filter(e => new Date(e.date) <= new Date()).length}
                    </div>
                    <div className="stat-label">Прошедших</div>
                  </div>
                </div>
              </div>
              <div className="stats-section">
                <h3>По волонтерам</h3>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">
                      {events.reduce((total, event) => {
                        const eventApplications = applications.filter(a => a.event?.id === event.id);
                        return total + eventApplications.length;
                      }, 0)}
                    </div>
                    <div className="stat-label">Всего заявок</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {events.reduce((total, event) => {
                        const eventApplications = applications.filter(a => a.event?.id === event.id);
                        return total + eventApplications.filter(a => a.status === 'approved').length;
                      }, 0)}
                    </div>
                    <div className="stat-label">Одобренных заявок</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {events.reduce((total, event) => {
                        const eventApplications = applications.filter(a => a.event?.id === event.id);
                        return total + eventApplications.filter(a => a.attendance).length;
                      }, 0)}
                    </div>
                    <div className="stat-label">Фактически присутствовали</div>
                  </div>
                </div>
              </div>
              <div className="stats-section">
                <h3>По отчетам</h3>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-number">{reports.length}</div>
                    <div className="stat-label">Всего отчетов</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {reports.reduce((total, report) => total + (report.trees_planted || 0), 0)}
                    </div>
                    <div className="stat-label">Всего посажено деревьев</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-number">
                      {reports.reduce((total, report) => total + (report.participants_count || 0), 0)}
                    </div>
                    <div className="stat-label">Участников во всех мероприятиях</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowStatisticsModal(false)} className="btn-secondary">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoordinatorDashboard;