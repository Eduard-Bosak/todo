// ============================================
// Главный компонент приложения
// Здесь настраивается маршрутизация (навигация между страницами)
// ============================================

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';      // Главная страница (рабочий стол)
import SprintPage from './pages/SprintPage';  // Страница активного спринта (канбан доска)
import AdminPage from './pages/AdminPage';    // Панель администратора (создание задач)
import './App.css';                           // Подключение стилей

/**
 * Главный компонент App
 * Отвечает за:
 * 1. Навигацию между страницами (Router)
 * 2. Отображение меню навигации
 * 3. Управление маршрутами (Routes)
 */
function App() {
  // TODO: Здесь нужно будет добавить управление состоянием приложения:
  // const [tasks, setTasks] = useState<Task[]>([]);  // Список всех задач
  // const [sprints, setSprints] = useState<Sprint[]>([]);  // Список спринтов

  return (
    <Router>
      <div className="App">
        {/* Навигационное меню - показывается на всех страницах */}
        <nav>
          <ul>
            {/* Ссылка на главную страницу */}
            <li><Link to="/">Главная</Link></li>
            {/* Ссылка на страницу активного спринта */}
            <li><Link to="/sprint">Активный спринт</Link></li>
            {/* Ссылка на панель администратора */}
            <li><Link to="/admin">Админ панель</Link></li>
          </ul>
        </nav>

        {/* Определение маршрутов - какой компонент показывать на каком URL */}
        <Routes>
          {/* Главная страница - путь "/" */}
          <Route path="/" element={<HomePage />} />
          {/* Страница спринта - путь "/sprint" */}
          <Route path="/sprint" element={<SprintPage />} />
          {/* Панель администратора - путь "/admin" */}
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
