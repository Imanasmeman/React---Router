import { Outlet, Link } from 'react-router-dom';

function Layout() {
  return (
    <div className="layout">
      {/* This header appears on EVERY page */}
      <header>
        <h1>My Awesome Website</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
      
      {/* This is where child pages render */}
      <main>
        <Outlet />  {/* The magic happens here! */}
      </main>
      
      {/* This footer appears on EVERY page */}
      <footer>
        <p>© 2024 My Awesome Website</p>
      </footer>
    </div>
  );
}


export default Layout