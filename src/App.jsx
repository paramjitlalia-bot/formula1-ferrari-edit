import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DriversPage from './pages/DriversPage';
import GalleryPage from './pages/GalleryPage';
import RacesPage from './pages/RacesPage';
import StandingsPage from './pages/StandingsPage';
import CalendarPage from './pages/CalendarPage';
import LifestylePage from './pages/LifestylePage';
import HistoryPage from './pages/HistoryPage';
import JourneyPage from './pages/JourneyPage';
import FanMessagesPage from './pages/FanMessagesPage';
import AdminMessagesPage from './pages/AdminMessagesPage';
import LoginPage from './pages/LoginPage';
import { AuthProvider } from './context/AuthContext';
import './index.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/drivers" element={<DriversPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/races" element={<RacesPage />} />
            <Route path="/standings" element={<StandingsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/lifestyle" element={<LifestylePage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/fan-messages" element={<FanMessagesPage />} />
            <Route path="/admin/login" element={<LoginPage />} />
            <Route path="/admin/messages" element={<AdminMessagesPage />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
