import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { DesignPage } from './pages/DesignPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {/* Subtle 0.03 tactile paper/film noise overlay across entire viewport */}
        <div aria-hidden="true" className="noise-overlay" />
        <ScrollProgressBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/design" element={<DesignPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
