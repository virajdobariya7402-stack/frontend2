import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function DoctorHome() {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const loadQueue = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/doctor/queue`, {
        headers: authHeaders(),
      })
      setQueue(response.data?.queue || response.data || [])
    } catch (err) {
      setError('Failed to load queue')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadQueue()
  }, [])

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(135deg, #eefdf8, #f8fffd);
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
          margin-bottom: 15px;
          transition: 0.3s;
        }

        .card-ui:hover {
          transform: translateY(-4px);
        }

        .token {
          font-size: 22px;
          font-weight: bold;
          color: #198754;
        }

        .label {
          font-size: 12px;
          color: #6c757d;
        }

        .status {
          padding: 5px 10px;
          border-radius: 20px;
          font-size: 12px;
          text-transform: uppercase;
          background: #0d6efd;
          color: #fff;
        }

        .btn-ui {
          border-radius: 8px;
          font-size: 12px;
          padding: 6px 12px;
        }

        .highlight {
          border-left: 5px solid #20c997;
        }
      `}</style>

      <div className="container-ui container">
        <h3 className="title">👨‍⚕️ Today's Queue</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        {queue.length ? (
          queue.map((item, index) => {
            const appointmentId =
              item.appointmentId || item.appointment?.id || ''

            return (
              <div
                key={item.id || item._id || index}
                className={`card-ui ${index === 0 ? 'highlight' : ''}`}
              >
                <div className="d-flex justify-content-between align-items-center flex-wrap">

                  <div>
                    <div className="token">
                      Token #{item.tokenNumber || index + 1}
                    </div>
                    <div className="label">
                      {item.patientName ||
                        item.patient ||
                        item.appointment?.patient?.name ||
                        'Patient'}
                    </div>
                    <div className="label">
                      Appointment ID: {appointmentId || '-'}
                    </div>
                  </div>

                  <div>
                    <span className="status">
                      {item.status || 'in-progress'}
                    </span>
                  </div>

                  <div className="d-flex gap-2 mt-2 mt-md-0">
                    <button
                      className="btn btn-success btn-ui"
                      onClick={() =>
                        navigate(
                          `/doctor/prescription?appointmentId=${appointmentId}`
                        )
                      }
                    >
                      💊 Add Medicine
                    </button>

                    <button
                      className="btn btn-outline-primary btn-ui"
                      onClick={() =>
                        navigate(
                          `/doctor/report?appointmentId=${appointmentId}`
                        )
                      }
                    >
                      📄 Add Report
                    </button>
                  </div>

                </div>
              </div>
            )
          })
        ) : (
          <p>{loading ? 'Loading...' : 'No queue available'}</p>
        )}
      </div>
    </>
  )
}