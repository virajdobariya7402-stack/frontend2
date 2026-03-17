import { useEffect, useState } from 'react'
import axios from 'axios'
import AppointmentsDetails from './AppointmentsDetails'

const BASE_URL = import.meta.env.VITE_API_URL

const formatDate = (value) => {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleListAppointments = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/appointments/my`, {
        headers: authHeaders(),
      })
      setAppointments(response.data?.appointments || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load appointments'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleViewDetails = async (appointment) => {
    setError('')
    setLoading(true)
    try {
      const id = appointment?.id || appointment?._id
      if (!id) {
        setSelectedAppointment(appointment)
        return
      }
      const response = await axios.get(`${BASE_URL}/appointments/${id}`, {
        headers: authHeaders(),
      })
      setSelectedAppointment(response.data?.appointment || response.data)
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load details'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleListAppointments()
  }, [])

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(135deg, #e8fdf5, #f6fffb);
        }

        .container-ui {
          padding: 30px;
        }

        .title {
          color: #198754;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .card-ui {
          background: #fff;
          border-radius: 15px;
          padding: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: 0.3s;
          margin-bottom: 15px;
        }

        .card-ui:hover {
          transform: translateY(-5px);
        }

        .row-ui {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .label {
          font-size: 12px;
          color: #6c757d;
        }

        .value {
          font-weight: 500;
        }

        .badge-ui {
          background: #ffc107;
          color: #000;
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          text-transform: uppercase;
        }

        .btn-ui {
          background: linear-gradient(135deg, #20c997, #198754);
          color: white;
          border: none;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 13px;
          transition: 0.3s;
        }

        .btn-ui:hover {
          background: linear-gradient(135deg, #198754, #157347);
        }

        .alert {
          border-radius: 10px;
        }

        .empty {
          text-align: center;
          color: #6c757d;
          margin-top: 30px;
        }
      `}</style>

      <div className="container-ui container">
        <h3 className="title">📋 My Appointments</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        {selectedAppointment ? (
          <AppointmentsDetails
            appointment={selectedAppointment}
            onBack={() => setSelectedAppointment(null)}
          />
        ) : loading ? (
          <p>Loading...</p>
        ) : appointments.length ? (
          appointments.map((appt, index) => (
            <div
              key={appt.id || appt._id || index}
              className="card-ui"
            >
              <div className="row-ui">
                <div>
                  <div className="label">Date</div>
                  <div className="value">
                    {formatDate(appt.appointmentDate || appt.date)}
                  </div>
                </div>

                <div>
                  <div className="label">Time</div>
                  <div className="value">
                    {appt.timeSlot || appt.time || '-'}
                  </div>
                </div>

                <div>
                  <div className="label">Token</div>
                  <div className="value">
                    {appt.queueEntry?.tokenNumber ||
                      appt.token ||
                      appt.tokenNumber ||
                      '-'}
                  </div>
                </div>

                <div>
                  <div className="label">Status</div>
                  <div className="badge-ui">
                    {appt.queueEntry?.status || appt.status || 'waiting'}
                  </div>
                </div>

                <div>
                  <button
                    className="btn-ui"
                    onClick={() => handleViewDetails(appt)}
                    disabled={loading}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty">No appointments found.</div>
        )}
      </div>
    </>
  )
}