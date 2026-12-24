import TaskList from "./pages/TaskTree";
import './App.css'
import { Route, Routes } from 'react-router-dom'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<TaskList/>}/>
      </Routes>
    </>
  )
}

export default App
