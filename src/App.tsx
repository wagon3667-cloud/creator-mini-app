import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Layout/Header';
import { Navigation } from './components/Layout/Navigation';
import { Home } from './pages/Home';
import { Content } from './pages/Content';
import { ContentDetail } from './pages/ContentDetail';
import { Subscription } from './pages/Subscription';
import { Profile } from './pages/Profile';
import { useTelegramWebApp } from './utils/telegram';
import './styles/index.css';

function App() {
  const { isDark } = useTelegramWebApp();

  return (
    <div className={`min-h-screen ${isDark ? 'dark' : ''}`}>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header />
          
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/content" element={<Content />} />
              <Route path="/content/:id" element={<ContentDetail />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          
          <Navigation />
        </div>
      </Router>
    </div>
  );
}

export default App;
