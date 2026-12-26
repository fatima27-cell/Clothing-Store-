
import { NavLink } from 'react-router-dom'

function Navbar({ cartCount }) {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#52694D' : '#465443',
    fontWeight: isActive ? 'bold' : '500',
    borderBottom: isActive
      ? '2px solid #52694D'
      : '2px solid transparent'
  })

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-light sticky-top"
        style={{
          backgroundColor: '#F7F8F4',
          borderBottom: '2px solid #879D7B',
          boxShadow: '0 3px 10px rgba(41, 55, 43, 0.10)',
          padding: '15px 0'
        }}
      >
        <div className="container">

          {/* Store Name */}
          <NavLink
            to="/"
            className="navbar-brand fw-bold text-decoration-none"
            style={{
              color: '#29372B',
              fontSize: '22px',
              letterSpacing: '1px'
            }}
          >
            CLOTHING STORE
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarMenu"
            aria-controls="navbarMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navigation Links */}
          <div className="collapse navbar-collapse" id="navbarMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className="nav-link"
                  style={linkStyle}
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/products"
                  className="nav-link"
                  style={linkStyle}
                >
                  Products
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/cart"
                  className="nav-link"
                  style={linkStyle}
                >
                  Cart ({cartCount})
                </NavLink>
              </li>

            </ul>
          </div>

        </div>
      </nav>
    </header>
  )
}

export default Navbar
