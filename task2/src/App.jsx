import './App.css'
import Task from './pages/Task'
import { Routes, Route } from 'react-router-dom'   

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Task />} />  
      </Routes>
    </>
  )
}

export default App
