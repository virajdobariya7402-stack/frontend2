import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function AddReport() {
  const [searchParams] = useSearchParams()
  const [appointmentId, setAppointmentId] = useState('')
  const [diagnosis, setDiagnosis] = useState('')
  const [testRecommended, setTestRecommended] = useState('')
  const [remarks, setRemarks] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  useEffect(() => {
    const id = searchParams.get('appointmentId')
    if (id) setAppointmentId(id)
  }, [searchParams])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await axios.post(
        `${BASE_URL}/reports/${appointmentId}`,
        { appointmentId, diagnosis, testRecommended, remarks },
        { headers: authHeaders() }
      )

      setSuccess('✅ Report saved successfully')
      setDiagnosis('')
      setTestRecommended('')
      setRemarks('')
    } catch {
      setError('❌ Failed to save report')
    } finally {
      setLoading(false)
    }
  }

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
          padding: 25px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
        }

        .section-title {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #198754;
        }

        .input-ui {
          border-radius: 8px;
        }

        .btn-ui {
          border-radius: 8px;
          font-size: 14px;
        }
      `}</style>

      <div className="container-ui container">
        <h3 className="title">📄 Medical Report</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="card-ui">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Appointment ID</label>
              <input
                className="form-control input-ui"
                value={appointmentId}
                onChange={(e) => setAppointmentId(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <div className="section-title">Diagnosis *</div>
              <input
                className="form-control input-ui"
                placeholder="Enter diagnosis"
                value={diagnosis}
                onChange={(e) => setDiagnosis(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <div className="section-title">Recommended Tests</div>
              <input
                className="form-control input-ui"
                placeholder="e.g. Blood Test, X-Ray"
                value={testRecommended}
                onChange={(e) => setTestRecommended(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <div className="section-title">Doctor Remarks</div>
              <textarea
                className="form-control input-ui"
                rows={4}
                placeholder="e.g. Take rest, follow up after 5 days"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>

            <button className="btn btn-success w-100 btn-ui" disabled={loading}>
              {loading ? 'Saving...' : 'Save Report'}
            </button>

          </form>
        </div>
      </div>
    </>
  )
}