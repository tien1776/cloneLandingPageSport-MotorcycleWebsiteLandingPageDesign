import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import BikeDetail from './pages/BikeDetail.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/mau-xe/:slug" element={<BikeDetail />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
