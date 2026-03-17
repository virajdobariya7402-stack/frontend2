import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [role, setRole] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const userRole = localStorage.getItem('role')
    const token = localStorage.getItem('auth_token')

    if (userRole && token) {
      setRole(userRole)
      setIsLoggedIn(true)
    } else {
      setRole(null)
      setIsLoggedIn(false)
    }
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('role')
    localStorage.removeItem('token')
    setRole(null)
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <>
      <style>{`
        .navbar-ui {
          background: linear-gradient(135deg, #20c997, #198754);
          padding: 12px 0;
        }

        .navbar-brand {
          font-weight: 600;
          color: white !important;
          font-size: 20px;
        }

        .nav-link {
          color: rgba(255,255,255,0.85) !important;
          font-weight: 500;
          margin: 0 5px;
          transition: 0.3s;
        }

        .nav-link:hover {
          color: #ffffff !important;
          transform: translateY(-1px);
        }

        .nav-link.active {
          color: #ffffff !important;
          border-bottom: 2px solid white;
        }

        .logout-btn {
          border-radius: 20px;
          padding: 5px 15px;
          border: 1px solid white;
          color: white;
          background: transparent;
          transition: 0.3s;
        }

        .logout-btn:hover {
          background: white;
          color: #198754;
        }

        .role-badge {
          background: rgba(255,255,255,0.2);
          color: white;
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
          text-transform: uppercase;
        }
      `}</style>

      <nav className="navbar navbar-expand-lg navbar-ui">
        <div className="container">
          <Link className="navbar-brand" to="/login">
            🏥 Clinic
          </Link>

          {isLoggedIn && role === 'patient' && (
            <div className="d-none d-lg-flex align-items-center gap-2 small">
              <span className="text-white">Clinic System</span>
              <span className="role-badge">{role}</span>
            </div>
          )}

          <button
            className="navbar-toggler border-0 bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav ms-auto align-items-lg-center">

              {!isLoggedIn ? (
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">
                    Login
                  </NavLink>
                </li>
              ) : (
                <>
                  {role === 'admin' && (
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/adminhome">
                        Dashboard
                      </NavLink>
                    </li>
                  )}

                  {role === 'doctor' && (
                    <>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/doctorhome">
                          Queue
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/doctor/prescription">
                          Prescription
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/doctor/report">
                          Report
                        </NavLink>
                      </li>
                    </>
                  )}

                  {role === 'patient' && (
                    <>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/patienthome">
                          Dashboard
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/patient/book">
                          Book
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/patient/appointments">
                          Appointments
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/patient/prescriptions">
                          Prescriptions
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink className="nav-link" to="/patient/reports">
                          Reports
                        </NavLink>
                      </li>
                    </>
                  )}

                  {role === 'receptionist' && (
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/receptionisthome">
                        Reception
                      </NavLink>
                    </li>
                  )}

                  <li className="nav-item ms-lg-3">
                    <button
                      className="logout-btn"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </li>
                </>
              )}

            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}