interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-title">Palm</div>
        {/* <div className="navbar-links">
          <Link
            to="/"
            className={`navbar-link${location.pathname === '/' ? ' active' : ''}`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`navbar-link${location.pathname === '/about' ? ' active' : ''}`}
          >
            About
          </Link>
          <Link
            to="/palm-capture"
            className={`navbar-link${location.pathname === '/palm-capture' ? ' active' : ''}`}
          >
            Palm Capture
          </Link>
        </div> */}
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout 