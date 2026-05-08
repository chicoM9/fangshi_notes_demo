import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import LoginPage from './pages/LoginPage'
import OnboardingPage from './pages/OnboardingPage'
import ProfileCardPage from './pages/ProfileCardPage'
import HomePage from './pages/HomePage'
import FolderPage from './pages/FolderPage'
import NotePage from './pages/NotePage'
import SearchPage from './pages/SearchPage'
import NewNotePage from './pages/NewNotePage'
import QuestionSearchPage from './pages/QuestionSearchPage'
import QuestionPracticePage from './pages/QuestionPracticePage'
import ProfileInsightPage from './pages/ProfileInsightPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/profile-card" element={<ProfileCardPage />} />
        <Route path="/profile-insight" element={<ProfileInsightPage />} />
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/folder/:id" element={<FolderPage />} />
          <Route path="/note/:id" element={<NotePage />} />
          <Route path="/note/:id/questions" element={<QuestionSearchPage />} />
          <Route path="/note/new" element={<NewNotePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/question/:questionId" element={<QuestionPracticePage />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
