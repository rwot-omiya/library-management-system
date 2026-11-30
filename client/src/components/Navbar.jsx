import { Link, useNavigate } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem('access_token'));

  function logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('auth_user');
    navigate('/');
    window.location.reload();
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Library catalog home">
          <span className="brand-mark">L</span>
          <span>Northstar Library</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <Link to="/">Catalog</Link>
          <Link to="/reading-list">Reading list <span className="nav-count">{readingList.length}</span></Link>
          <Link to="/book-space">Book a space</Link>
          {isAuthenticated ? <button className="nav-button" type="button" onClick={logout}>Log out</button> : <Link to="/login">Log in</Link>}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
