import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainView from "./pages/MainView";

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<MainView/>}/>
      </Routes>
    </>
  )
}

export default App
