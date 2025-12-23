import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import MainDashboard from './components/MainDashboard'

function App() {
  const [boards] = useState([
    {
      id: 1,
      title: "Учебная доска",
      description: "Доска для заданий и конспектов по React",
      createdAt: "2025-03-15",
    },
    {
      id: 2,
      title: "Рабочая доска",
      description: "Список текущих рабочих задач",
      createdAt: "2025-03-11",
    },
    {
      id: 3,
      title: "Чтение",
      description: "Список книг и заметки по ним",
      createdAt: "2025-04-20",
    },
    {
      id: 4,
      title: "Тренировка",
      description: "Программы тренировок и прогресс",
      createdAt: "2025-04-25",
    },
  ]);


  return (
    <div>
      <div>
        <Header />
        <MainDashboard boards={boards}/>
      </div>
    </div>
  );
}

export default App;
