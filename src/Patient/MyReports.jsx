import { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function MyReports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleListReports = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/reports/my`, {
        headers: authHeaders(),
      })
      setReports(response.data?.reports || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load reports'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleListReports()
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
          margin-bottom: 20px;
          transition: 0.3s;
        }

        .card-ui:hover {
          transform: translateY(-5px);
        }

        .report-title {
          font-weight: 600;
          color: #198754;
        }

        .report-info {
          font-size: 13px;
          color: #6c757d;
        }

        .btn-ui {
          background: linear-gradient(135deg, #0d6efd, #0a58ca);
          color: white;
          border: none;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 13px;
          margin-right: 10px;
        }

        .btn-ui:hover {
          background: linear-gradient(135deg, #0a58ca, #084298);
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
        <h3 className="title">📄 My Reports</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : reports.length ? (
          reports.map((rep, index) => (
            <div key={rep.id || rep._id || index} className="card-ui">
              
              <h5 className="report-title">
                {rep.title || `Report #${index + 1}`}
              </h5>

              <p className="report-info">
                Date: {rep.date || rep.createdAt || '-'}
              </p>

              <p className="report-info">
                Type: {rep.type || 'General Report'}
              </p>

              <div className="mt-2">
                {rep.fileUrl && (
                  <>
                    <a
                      href={rep.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-ui"
                    >
                      View
                    </a>

                    <a
                      href={rep.fileUrl}
                      download
                      className="btn-ui"
                    >
                      Download
                    </a>
                  </>
                )}
              </div>

            </div>
          ))
        ) : (
          <div className="empty">No reports found.</div>
        )}
      </div>
    </>
  )
}