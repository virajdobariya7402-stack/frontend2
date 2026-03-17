import { useEffect, useState } from 'react'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

export default function MyPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleListPrescriptions = async () => {
    setError('')
    setLoading(true)
    try {
      const response = await axios.get(`${BASE_URL}/prescriptions/my`, {
        headers: authHeaders(),
      })
      setPrescriptions(response.data?.prescriptions || response.data || [])
    } catch (err) {
      const data = err?.response?.data
      setError(
        data?.message || data?.error || err?.message || 'Failed to load prescriptions'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    handleListPrescriptions()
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
        }

        .medicine {
          background: #f8f9fa;
          padding: 10px;
          border-radius: 10px;
          margin-bottom: 10px;
        }

        .medicine-name {
          font-weight: 600;
          color: #198754;
        }

        .medicine-info {
          font-size: 13px;
          color: #6c757d;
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
        <h3 className="title">💊 My Prescriptions</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
          <p>Loading...</p>
        ) : prescriptions.length ? (
          prescriptions.map((pres, index) => (
            <div key={pres.id || pres._id || index} className="card-ui">
              
              <h5 className="mb-3">Prescription #{index + 1}</h5>

              {pres.medicines?.length ? (
                pres.medicines.map((med, i) => (
                  <div key={i} className="medicine">
                    <div className="medicine-name">
                      {med.name || 'Medicine'}
                    </div>
                    <div className="medicine-info">
                      Dose: {med.dosage || '-'} | 
                      Frequency: {med.frequency || '-'} | 
                      Duration: {med.duration || '-'}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-secondary mb-0">
                  No medicines listed.
                </p>
              )}

            </div>
          ))
        ) : (
          <div className="empty">No prescriptions found.</div>
        )}
      </div>
    </>
  )
}