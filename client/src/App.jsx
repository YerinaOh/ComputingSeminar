import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import LandingPage from './pages/LandingPage'
import SearchResultsPage from './pages/SearchResultsPage'
import UniversityDetailPage from './pages/UniversityDetailPage'
import MyPage from './pages/MyPage'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<LandingPage />} />
        <Route path="search" element={<SearchResultsPage />} />
        <Route path="university/:id" element={<UniversityDetailPage />} />
        <Route path="mypage" element={<MyPage />} />
      </Route>
    </Routes>
  )
}
