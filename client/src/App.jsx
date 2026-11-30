import { Route, Routes } from 'react-router-dom';
import BookDetail from './pages/BookDetail';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import ReadingListPage from './pages/ReadingListPage';
import RegisterPage from './pages/RegisterPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { ReadingListProvider } from './context/ReadingListContext';

function App() {
  return (
    <ReadingListProvider>
      <div className="app-shell">
        <Navbar />
        <main className="page-container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books/:id" element={<BookDetail />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/reading-list" element={<ReadingListPage />} />
            <Route path="/book-space" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
          </Routes>
        </main>
        <footer className="site-footer">Browse thoughtfully · Read widely · Return often</footer>
      </div>
    </ReadingListProvider>
  );
}

export default App;
