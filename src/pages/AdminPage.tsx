// ============================================
// Панель администратора (Создание задач)
// Форма для добавления новых задач в систему
// ============================================

import React, { useState } from 'react';

/**
 * Компонент панели администратора
 * 
 * Функциональность:
 * 1. Форма создания новой задачи с полями:
 *    - Название (макс 40 символов)
 *    - Описание (макс 40 символов)
 *    - Время выполнения (часы/дни с валидацией)
 *    - Исполнитель
 *    - Спринт
 * 2. Валидация всех полей перед сохранением
 * 3. Генерация ID задачи в формате XX-1234
 * 4. Проверка времени до конца спринта
 * 
 * Требования к валидации:
 * - Название не более 40 символов
 * - Описание не более 40 символов (необязательное поле)
 * - ID задачи: XX-1234 (XX - любые буквы, 1234 - цифры)
 * - Время: если >= 8 часов, показывать в днях
 * - Проверять что времени до конца спринта хватит на выполнение задачи
 */
const AdminPage: React.FC = () => {
  // Состояние формы - хранит данные всех полей
  const [formData, setFormData] = useState({
    title: '',           // Название задачи
    description: '',     // Описание задачи
    estimatedTime: 0,    // Время выполнения в часах
    assignee: '',        // Кто будет выполнять
    sprint: ''           // К какому спринту относится
  });

  /**
   * Обработчик отправки формы
   * Вызывается при нажатии кнопки "Создать задачу"
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();  // Предотвращаем перезагрузку страницы
    
    // TODO: Добавить валидацию полей:
    // 1. Проверить что title не пустой и <= 40 символов
    // 2. Сгенерировать ID задачи в формате XX-1234
    // 3. Проверить что выбран спринт
    // 4. Проверить что времени до конца спринта хватит на задачу
    // 5. Создать объект Task с текущей датой createdAt
    // 6. Добавить задачу в общий список (вызвать функцию из props)
    
    console.log('Создание задачи:', formData);
  };

  return (
    <div className="admin-page">
      <h1>Панель администратора</h1>
      
      {/* Форма создания новой задачи */}
      <form onSubmit={handleSubmit}>
        
        {/* Поле 1: Название задачи (обязательное, макс 40 символов) */}
        <div>
          <label>
            Название задачи (макс 40 символов):
            <input
              type="text"
              maxLength={40}  // HTML валидация - не больше 40 символов
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required  // Поле обязательное для заполнения
            />
          </label>
        </div>

        {/* Поле 2: Описание задачи (необязательное, макс 40 символов) */}
        <div>
          <label>
            Описание задачи (макс 40 символов):
            <textarea
              maxLength={40}  // Ограничение на количество символов
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Подробное описание задачи..."
            />
          </label>
        </div>

        {/* Поле 3: Время выполнения в часах (если >= 8, должно показываться в днях) */}
        <div>
          <label>
            Время выполнения (часы):
            <input
              type="number"
              min="0"  // Только положительные числа
              value={formData.estimatedTime}
              onChange={(e) => setFormData({...formData, estimatedTime: Number(e.target.value)})}
            />
          </label>
          {/* Подсказка: показываем конвертацию в дни если >= 8 часов */}
          {formData.estimatedTime >= 8 && (
            <small>
              ({(formData.estimatedTime / 8).toFixed(1)} дн.)
            </small>
          )}
        </div>

        {/* Поле 4: Исполнитель задачи (необязательное) */}
        <div>
          <label>
            Исполнитель:
            <input
              type="text"
              value={formData.assignee}
              onChange={(e) => setFormData({...formData, assignee: e.target.value})}
              placeholder="Имя исполнителя..."
            />
          </label>
        </div>

        {/* Поле 5: Выбор спринта (обязательное) */}
        <div>
          <label>
            Спринт:
            <select
              value={formData.sprint}
              onChange={(e) => setFormData({...formData, sprint: e.target.value})}
              required  // Обязательно нужно выбрать спринт
            >
              <option value="">Выберите спринт</option>
              {/* 
                TODO: Загрузить список доступных спринтов из состояния/props
                Пример:
                sprints.map(sprint => (
                  <option key={sprint.id} value={sprint.id}>
                    {sprint.name} ({sprint.startDate} - {sprint.endDate})
                  </option>
                ))
              */}
            </select>
          </label>
        </div>

        {/* Кнопка отправки формы */}
        <button type="submit">Создать задачу</button>
      </form>
    </div>
  );
};

export default AdminPage;
