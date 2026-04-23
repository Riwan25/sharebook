import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ padding: '1rem 2rem', borderBottom: '1px solid #ccc', display: 'flex', gap: '1.5rem' }}>
      <Link to="/">Home</Link>
      <Link to="/create-post">New Post</Link>
    </header>
  );
}

export default Header;
