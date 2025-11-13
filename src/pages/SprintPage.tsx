// ============================================
// Страница активного спринта (Канбан доска)
// Показывает задачи в виде колонок по статусам
// ============================================

import React from 'react';

/**
 * Компонент страницы активного спринта
 * 
 * Функциональность:
 * 1. Канбан доска с тремя колонками (К выполнению, В процессе, Выполнено)
 * 2. Фильтрация задач по участникам команды
 * 3. Перетаскивание задач между колонками (drag and drop)
 * 4. Показывать только задачи назначенные на отфильтрованного участника
 * 
 * Требования:
 * - При клике на задачу показывать её детальную информацию
 * - Возможность перетаскивать задачу из одной колонки в другую
 * - Счётчик задач в каждой колонке
 */
const SprintPage: React.FC = () => {
  // TODO: Получить список задач активного спринта из props/контекста
  // TODO: Добавить состояние для фильтра по участникам
  // const [selectedAssignee, setSelectedAssignee] = useState<string>('all');
  
  // TODO: Фильтровать задачи по выбранному участнику
  // const filteredTasks = selectedAssignee === 'all' 
  //   ? tasks 
  //   : tasks.filter(task => task.assignee === selectedAssignee);

  return (
    <div className="sprint-page">
      <h1>Активный спринт</h1>
      
      {/* Блок фильтров */}
      <div className="filters">
        <label>
          Фильтр по участникам:
          <select>
            <option>Все</option>
            {/* 
              TODO: Вывести список уникальных участников из задач
              Пример:
              [...new Set(tasks.map(t => t.assignee))].map(assignee => (
                <option key={assignee} value={assignee}>{assignee}</option>
              ))
            */}
          </select>
        </label>
      </div>

      {/* Канбан доска - три колонки */}
      <div className="kanban-board">
        {/* Колонка 1: Задачи к выполнению (backlog) */}
        <div className="column">
          <h3>К выполнению</h3>
          {/* 
            TODO: Вывести задачи со статусом 'backlog'
            filteredTasks.filter(task => task.status === 'backlog').map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          */}
        </div>
        
        {/* Колонка 2: Задачи в процессе выполнения (active) */}
        <div className="column">
          <h3>В процессе</h3>
          {/* 
            TODO: Вывести задачи со статусом 'active'
            filteredTasks.filter(task => task.status === 'active').map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          */}
        </div>
        
        {/* Колонка 3: Завершенные задачи (completed) */}
        <div className="column">
          <h3>Выполнено</h3>
          {/* 
            TODO: Вывести задачи со статусом 'completed'
            filteredTasks.filter(task => task.status === 'completed').map(task => (
              <TaskCard key={task.id} task={task} />
            ))
          */}
        </div>
      </div>
    </div>
  );
};

export default SprintPage;
