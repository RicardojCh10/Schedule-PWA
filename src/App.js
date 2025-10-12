import React, { useState, useEffect } from 'react';
import './App.css'; // Importamos nuestro archivo CSS

// Un componente pequeño para un ícono de basura (SVG)
// El estilo del ícono se maneja directamente en el CSS a través de la clase del botón
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
);

const daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

function App() {
  const initialSchedule = daysOfWeek.reduce((acc, day) => ({ ...acc, [day]: [] }), {});

  const [schedule, setSchedule] = useState(() => {
    try {
      const savedSchedule = localStorage.getItem('schedule');
      if (savedSchedule) {
        const parsed = JSON.parse(savedSchedule);
        daysOfWeek.forEach(day => {
          if (!parsed[day]) {
            parsed[day] = [];
          }
        });
        return parsed;
      }
      return initialSchedule;
    } catch (error) {
      console.error("Error al leer de localStorage", error);
      return initialSchedule;
    }
  });

  const [inputValue, setInputValue] = useState('');
  const [selectedDay, setSelectedDay] = useState(daysOfWeek[0]);

  useEffect(() => {
    try {
      localStorage.setItem('schedule', JSON.stringify(schedule));
    } catch (error) {
      console.error("Error al guardar en localStorage", error);
    }
  }, [schedule]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      alert('Por favor, escribe una actividad.');
      return;
    }
    const newActivity = { id: Date.now(), text: inputValue };
    
    const newSchedule = JSON.parse(JSON.stringify(schedule));
    newSchedule[selectedDay].push(newActivity);
    
    setSchedule(newSchedule);
    setInputValue('');
  };

  const handleDeleteTask = (day, taskId) => {
    const newSchedule = JSON.parse(JSON.stringify(schedule));
    newSchedule[day] = newSchedule[day].filter(task => task.id !== taskId);
    setSchedule(newSchedule);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Horario Semanal PWA</h1>
        <p>Planifica tu semana, con o sin conexión.</p>
      </header>
      
      <main>
        {/* Formulario para agregar actividades */}
        <div className="form-section">
          <h2>Añadir Actividad</h2>
          <form onSubmit={handleAddTask} className="add-activity-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Nueva actividad..."
              className="form-input"
            />
            <select 
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="form-select"
            >
              {daysOfWeek.map(day => <option key={day} value={day}>{day}</option>)}
            </select>
            <button
              type="submit"
              className="form-button"
            >
              Agregar
            </button>
          </form>
        </div>

        {/* Grid con el horario semanal */}
        <div className="schedule-grid">
          {daysOfWeek.map(day => (
            <div key={day} className="day-card">
              <h3>{day}</h3>
              <div className="tasks-list">
                {schedule[day] && schedule[day].length > 0 ? (
                  schedule[day].map(task => (
                    <div
                      key={task.id}
                      className="task-item"
                    >
                      <span className="task-text">{task.text}</span>
                      <button
                        onClick={() => handleDeleteTask(day, task.id)}
                        className="delete-button"
                        aria-label={`Eliminar tarea ${task.text}`}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="no-tasks">No hay actividades.</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
