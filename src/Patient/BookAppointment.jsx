import { useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function BookAppointment() {
  const [booking, setBooking] = useState({
    appointmentDate: '',
    timeSlot: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleBookAppointment = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const payload = {
        appointmentDate: booking.appointmentDate,
        timeSlot: booking.timeSlot,
      }
      await axios.post(`${BASE_URL}/appointments`, payload, {
        headers: authHeaders(),
      })
      setSuccess('Appointment booked successfully.')
      setBooking({ appointmentDate: '', timeSlot: '' })
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message ||
          data?.error ||
          err?.message ||
          'Failed to book appointment'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(135deg, #e8fdf5, #f6fffb);
        }

        .container-ui {
          max-width: 500px;
          margin: auto;
          padding-top: 40px;
        }

        .card-ui {
          border: none;
          border-radius: 15px;
          padding: 25px;
          background: #ffffff;
          box-shadow: 0 8px 25px rgba(0,0,0,0.05);
          animation: fadeIn 0.5s ease-in-out;
        }

        .title {
          text-align: center;
          color: #198754;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .form-label {
          font-weight: 500;
          color: #333;
        }

        .form-control, .form-select {
          border-radius: 10px;
          padding: 10px;
          border: 1px solid #ddd;
          transition: 0.3s;
        }

        .form-control:focus, .form-select:focus {
          border-color: #20c997;
          box-shadow: 0 0 6px rgba(32,201,151,0.4);
        }

        .btn-ui {
          width: 100%;
          background: linear-gradient(135deg, #20c997, #198754);
          color: white;
          border: none;
          padding: 10px;
          border-radius: 10px;
          font-weight: 500;
          transition: 0.3s;
        }

        .btn-ui:hover {
          background: linear-gradient(135deg, #198754, #157347);
        }

        .alert {
          border-radius: 10px;
          text-align: center;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="container-ui">
        <div className="card-ui">
          <h3 className="title">📅 Book Appointment</h3>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleBookAppointment}>
            <div className="mb-3">
              <label className="form-label">Appointment Date</label>
              <input
                type="date"
                className="form-control"
                value={booking.appointmentDate}
                onChange={(e) =>
                  setBooking((prev) => ({
                    ...prev,
                    appointmentDate: e.target.value,
                  }))
                }
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Time Slot</label>
              <select
                className="form-select"
                value={booking.timeSlot}
                onChange={(e) =>
                  setBooking((prev) => ({
                    ...prev,
                    timeSlot: e.target.value,
                  }))
                }
                required
              >
                <option value="">Select a time slot</option>
                <option>09:00-09:15</option>
                <option>09:15-09:30</option>
                <option>09:30-09:45</option>
                <option>09:45-10:00</option>
                <option>10:00-10:15</option>
                <option>10:15-10:30</option>
                <option>10:30-10:45</option>
                <option>10:45-11:00</option>
                <option>11:00-11:15</option>
                <option>11:15-11:30</option>
              </select>
            </div>

            <button className="btn-ui" disabled={loading}>
              {loading ? 'Booking...' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </div>
    </>
  )
}