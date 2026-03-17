import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

const emptyMedicine = { name: '', dosage: '', duration: '' }

export default function AddPrescription() {
  const [searchParams] = useSearchParams()
  const [appointmentId, setAppointmentId] = useState('')
  const [medicines, setMedicines] = useState([{ ...emptyMedicine }])
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const authHeaders = () => {
    const token =
      localStorage.getItem('auth_token') || localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  const handleMedicineChange = (index, field, value) => {
    setMedicines((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, [field]: value } : item
      )
    )
  }

  const handleAddMedicine = () => {
    setMedicines((prev) => [...prev, { ...emptyMedicine }])
  }

  const handleRemoveMedicine = (index) => {
    setMedicines((prev) => prev.filter((_, idx) => idx !== index))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      await axios.post(
        `${BASE_URL}/prescriptions/${appointmentId}`,
        { appointmentId, medicines, notes },
        { headers: authHeaders() }
      )

      setSuccess('✅ Prescription saved successfully')
      setMedicines([{ ...emptyMedicine }])
      setNotes('')
    } catch (err) {
      setError('❌ Failed to save prescription')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const id = searchParams.get('appointmentId')
    if (id) setAppointmentId(id)
  }, [searchParams])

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
        }

        .medicine-card {
          background: #f8f9fa;
          border-radius: 10px;
          padding: 10px;
          margin-bottom: 10px;
        }

        .btn-ui {
          border-radius: 8px;
          font-size: 12px;
        }
      `}</style>

      <div className="container-ui container">
        <h3 className="title">💊 Add Prescription</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="card-ui">
          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">Appointment ID</label>
              <input
                className="form-control"
                value={appointmentId}
                onChange={(e) => setAppointmentId(e.target.value)}
                required
              />
            </div>

            <h6 className="mt-3 mb-2">Medicines</h6>

            {medicines.map((medicine, index) => (
              <div key={index} className="medicine-card">
                <div className="row g-2 align-items-center">

                  <div className="col-md-4">
                    <input
                      className="form-control"
                      placeholder="Medicine Name"
                      value={medicine.name}
                      onChange={(e) =>
                        handleMedicineChange(index, 'name', e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <input
                      className="form-control"
                      placeholder="Dosage"
                      value={medicine.dosage}
                      onChange={(e) =>
                        handleMedicineChange(index, 'dosage', e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="col-md-3">
                    <input
                      className="form-control"
                      placeholder="Duration"
                      value={medicine.duration}
                      onChange={(e) =>
                        handleMedicineChange(index, 'duration', e.target.value)
                      }
                      required
                    />
                  </div>

                  <div className="col-md-2 text-end">
                    {medicines.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-outline-danger btn-sm btn-ui"
                        onClick={() => handleRemoveMedicine(index)}
                      >
                        ✖
                      </button>
                    )}
                  </div>

                </div>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-outline-secondary btn-sm mb-3 btn-ui"
              onClick={handleAddMedicine}
            >
              ➕ Add Medicine
            </button>

            <div className="mb-3">
              <label className="form-label">Notes</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="e.g. After food, avoid cold drinks"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button className="btn btn-success w-100" disabled={loading}>
              {loading ? 'Saving...' : 'Save Prescription'}
            </button>

          </form>
        </div>
      </div>
    </>
  )
}