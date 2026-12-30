import { Navigate, Route, Routes } from 'react-router-dom'
import MainView from "./pages/MainView";

function App() {

  return (
    <>
      <Routes>
        <Route path="/:todoId" element={<MainView/>}/>
        <Route path="/" element ={<Navigate to="/unknown" replace/>}/>
      </Routes>
    </>
  )
}

export default App
