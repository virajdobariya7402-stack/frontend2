import { useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function AdminHome() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'doctor',
  })

  const authHeaders = () => {
    const token = localStorage.getItem('auth_token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleFetchUsers = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/admin/users`, {
        headers: authHeaders(),
      })
      setUsers(response.data?.users || response.data || [])
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Faild users')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateUser = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
      }
      const response = await axios.post(`${BASE_URL}/admin/users`, payload, {
        headers: authHeaders(),
      })
      const created = response.data?.user || response.data
      setUsers((prev) => (created ? [created, ...prev] : prev))
      setForm({ name: '', email: '', password: '', role: 'doctor' })
    } catch (err) {
      const status = err?.response?.status
      const data = err?.response?.data
      const message =
        data?.message ||
        data?.error ||
        (typeof data === 'string' ? data : '') ||
        err?.message ||
        'Falid create user'
      setError(status ? `Error ${status}: ${message}` : message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* ===== UI CSS ===== */}
      <style>{`
        body {
          background: linear-gradient(135deg, #e8fdf5, #f6fffb);
        }

        .dashboard {
          padding: 30px;
        }

        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .title {
          color: #198754;
          font-weight: 600;
        }

        .badge-admin {
          background: #d1e7dd;
          color: #0f5132;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 14px;
        }

        .card-ui {
          border: none;
          border-radius: 15px;
          padding: 20px;
          background: #ffffff;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: 0.3s;
        }

        .card-ui:hover {
          transform: translateY(-3px);
        }

        .btn-ui {
          background: linear-gradient(135deg, #20c997, #198754);
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          transition: 0.3s;
        }

        .btn-ui:hover {
          background: linear-gradient(135deg, #198754, #157347);
        }

        .form-control, .form-select {
          border-radius: 10px;
          padding: 10px;
          border: 1px solid #ddd;
        }

        .form-control:focus {
          border-color: #20c997;
          box-shadow: 0 0 6px rgba(32,201,151,0.4);
        }

        .table thead {
          background: #e9f7ef;
        }

        .table tbody tr:hover {
          background: #f6fffb;
        }

        .alert {
          border-radius: 10px;
        }
      `}</style>

      {/* ===== UI ===== */}
      <div className="dashboard container">
        <div className="header">
          <h2 className="title">🏥 Admin Dashboard</h2>
          <span className="badge-admin">Admin</span>
        </div>

        {/* Fetch Button */}
        <div className="card-ui mb-4">
          <button
            className="btn-ui"
            onClick={handleFetchUsers}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Fetch Users'}
          </button>
        </div>

        {/* Error */}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row g-4">
          {/* Create User */}
          <div className="col-12 col-lg-5">
            <div className="card-ui">
              <h5 className="mb-3">Create User</h5>

              <form onSubmit={handleCreateUser}>
                <input
                  className="form-control mb-3"
                  placeholder="Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  required
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  required
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, password: e.target.value }))
                  }
                  required
                />

                <select
                  className="form-select mb-3"
                  value={form.role}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role: e.target.value }))
                  }
                >
                  <option value="doctor">Doctor</option>
                  <option value="receptionist">Receptionist</option>
                  <option value="patient">Patient</option>
                </select>

                <button className="btn-ui w-100" disabled={loading}>
                  Create User
                </button>
              </form>
            </div>
          </div>

          {/* Users Table */}
          <div className="col-12 col-lg-7">
            <div className="card-ui">
              <h5 className="mb-3">Users</h5>

              {users.length ? (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => (
                        <tr key={user.id || user._id || index}>
                          <td>{user.name || user.fullName || '-'}</td>
                          <td>{user.email || '-'}</td>
                          <td className="text-capitalize">
                            {user.role || '-'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted">No users found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}