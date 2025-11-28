import React, { useState } from 'react';
import { apiService } from '../../services/api.ts';
import type { LoginData, RegisterData } from '../../services/api';
import './Auth.css';

// Импортируем новые иконки
import GoogleIcon from '../../images/icons8-google-60.png';
import VkIcon from '../../images/icons8-vk-94.png';

interface AuthProps {
  onBackToMain: () => void;
  onAuthSuccess: () => void;
}

const Auth: React.FC<AuthProps> = ({ onBackToMain, onAuthSuccess }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const loginData: LoginData = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

    try {
      await apiService.login(loginData);
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const registerData: RegisterData = {
      username: formData.get('username') as string,
      email: formData.get('email') as string,
      first_name: formData.get('first_name') as string,
      last_name: formData.get('last_name') as string || '',
      password: formData.get('password') as string,
      password_confirm: formData.get('password_confirm') as string,
    };

    // Проверка совпадения паролей на фронтенде
    if (registerData.password !== registerData.password_confirm) {
      setError('Пароли не совпадают');
      setLoading(false);
      return;
    }

    try {
      await apiService.register(registerData);
      onAuthSuccess();
    } catch (err: any) {
      setError(err.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setError(null);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <button 
          className="back-button"
          onClick={onBackToMain}
        >
          ← Назад на главную
        </button>
        
        <div className="auth-card">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('login');
                resetForm();
              }}
            >
              Вход
            </button>
            <button 
              className={`tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('register');
                resetForm();
              }}
            >
              Регистрация
            </button>
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}
          
          {/* Login Form */}
          {activeTab === 'login' && (
            <div className="tab-content active">
              <h2 className="auth-title">Добро пожаловать!</h2>
              <p className="auth-subtitle">Войдите в свой аккаунт</p>
              
              <form id="login-form" onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-input" 
                    placeholder="Введите ваш email" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Пароль</label>
                  <input 
                    type="password" 
                    name="password"
                    className="form-input" 
                    placeholder="Введите ваш пароль" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <button type="submit" className="form-button" disabled={loading}>
                  {loading ? 'Вход...' : 'Войти'}
                </button>
                
                <a href="#" className="form-link">Забыли пароль?</a>
              </form>
              
              <div className="divider">
                <div className="divider-line"></div>
                <div className="divider-text">или</div>
                <div className="divider-line"></div>
              </div>
              
              <div className="social-login">
                <button className="social-btn vk-btn" type="button" disabled={loading}>
                  <img src={VkIcon} alt="VK" className="social-icon-img" />
                  VK
                </button>
                <button className="social-btn google-btn" type="button" disabled={loading}>
                  <img src={GoogleIcon} alt="Google" className="social-icon-img" />
                  Google
                </button>
              </div>
            </div>
          )}
          
          {/* Register Form */}
          {activeTab === 'register' && (
            <div className="tab-content active">
              <h2 className="auth-title">Создать аккаунт</h2>
              <p className="auth-subtitle">Зарегистрируйтесь для участия в проекте</p>
              
              <form id="register-form" onSubmit={handleRegisterSubmit}>
                <div className="form-group">
                  <label className="form-label">Имя</label>
                  <input 
                    type="text" 
                    name="first_name"
                    className="form-input" 
                    placeholder="Введите ваше имя" 
                    required 
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Фамилия</label>
                  <input 
                    type="text" 
                    name="last_name"
                    className="form-input" 
                    placeholder="Введите вашу фамилию" 
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Имя пользователя</label>
                  <input 
                    type="text" 
                    name="username"
                    className="form-input" 
                    placeholder="Придумайте имя пользователя" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-input" 
                    placeholder="Введите ваш email" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Пароль</label>
                  <input 
                    type="password" 
                    name="password"
                    className="form-input" 
                    placeholder="Придумайте пароль" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Подтверждение пароля</label>
                  <input 
                    type="password" 
                    name="password_confirm"
                    className="form-input" 
                    placeholder="Повторите пароль" 
                    required 
                    disabled={loading}
                  />
                </div>
                
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      required 
                      className="checkbox-input" 
                      disabled={loading}
                    />
                    <span className="checkbox-text">
                      Я согласен с <a href="#" className="form-link">условиями использования</a> и <a href="#" className="form-link">политикой конфиденциальности</a>
                    </span>
                  </label>
                </div>
                
                <button type="submit" className="form-button" disabled={loading}>
                  {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>
              </form>
              
              <div className="divider">
                <div className="divider-line"></div>
                <div className="divider-text">или</div>
                <div className="divider-line"></div>
              </div>
              
              <div className="social-login">
                <button className="social-btn vk-btn" type="button" disabled={loading}>
                  <img src={VkIcon} alt="VK" className="social-icon-img" />
                  VK
                </button>
                <button className="social-btn google-btn" type="button" disabled={loading}>
                  <img src={GoogleIcon} alt="Google" className="social-icon-img" />
                  Google
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;