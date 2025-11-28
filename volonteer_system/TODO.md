# TODO List

## 1. Overlay приветствия после регистрации

- [ ] Добавить state showWelcomeOverlay в App.tsx
- [ ] В handleAuthSuccess показать overlay на 3 секунды
- [ ] Добавить CSS для overlay

## 2. Кнопка "На главную" на каждой странице

- [ ] Передать prop onBackToMain в VolunteerCatalog из App.tsx
- [ ] Добавить кнопку "На главную" в VolunteerCatalog.tsx
- [ ] Передать prop onBackToMain в Events из App.tsx
- [ ] Добавить кнопку "На главную" в Events.tsx
- [ ] Передать prop onBackToMain в Donations из App.tsx
- [ ] Добавить кнопку "На главную" в Donations.tsx

## 3. Фильтрация на всех страницах

- [ ] В Events.tsx: добавить state для фильтров, tabs, данных
- [ ] Реализовать фильтрацию по tabs (Все, Предстоящие, Текущие, Завершенные)
- [ ] Реализовать фильтрацию по полям (поиск, тип, статус, даты, навыки)
- [ ] В VolunteerCatalog.tsx: добавить state для фильтров, данных
- [ ] Реализовать фильтрацию по полям (поиск, навыки, рейтинг, доступность, опыт)
- [ ] В Donations.tsx: заменить alert на реальную фильтрацию
- [ ] Добавить state для фильтров и данных в Donations.tsx
