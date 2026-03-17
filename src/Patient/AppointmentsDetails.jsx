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

export default function AppointmentsDetails({ appointment, onBack }) {
  if (!appointment) return null

  const dateValue = appointment.appointmentDate || appointment.date
  const timeValue = appointment.timeSlot || appointment.time || '-'
  const tokenValue =
    appointment.queueEntry?.tokenNumber ||
    appointment.token ||
    appointment.tokenNumber ||
    '-'
  const statusValue =
    appointment.queueEntry?.status || appointment.status || 'waiting'

  return (
    <>
      <style>{`
        .container-ui {
          padding: 20px;
        }

        .back-btn {
          border-radius: 8px;
        }

        .card-ui {
          border: none;
          border-radius: 15px;
          padding: 20px;
          background: #ffffff;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          margin-bottom: 20px;
        }

        .title {
          color: #198754;
          font-weight: 600;
          margin-bottom: 15px;
        }

        .info-row {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }

        .info-box {
          background: #f8f9fa;
          padding: 10px 15px;
          border-radius: 10px;
          min-width: 120px;
        }

        .label {
          font-size: 12px;
          color: #6c757d;
        }

        .value {
          font-weight: 600;
        }

        .badge-ui {
          background: #ffc107;
          color: #000;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          text-transform: uppercase;
        }

        .empty-text {
          color: #6c757d;
          font-size: 14px;
        }
      `}</style>

      <div className="container-ui">

        <button
          className="btn btn-outline-secondary btn-sm back-btn mb-3"
          onClick={onBack}
        >
          ⬅ Back
        </button>

        <div className="card-ui">
          <h5 className="title">📅 Appointment Details</h5>

          <div className="info-row">
            <div className="info-box">
              <div className="label">Date</div>
              <div className="value">{formatDate(dateValue)}</div>
            </div>

            <div className="info-box">
              <div className="label">Time</div>
              <div className="value">{timeValue}</div>
            </div>

            <div className="info-box">
              <div className="label">Token</div>
              <div className="value">{tokenValue}</div>
            </div>

            <div className="info-box">
              <div className="label">Status</div>
              <div className="badge-ui">{statusValue}</div>
            </div>
          </div>
        </div>

        <div className="card-ui">
          <h5 className="title">💊 Prescription</h5>
          <p className="empty-text">
            No prescription added for this appointment yet.
          </p>
        </div>

        <div className="card-ui">
          <h5 className="title">📄 Medical Report</h5>
          <p className="empty-text">
            No report added for this appointment yet.
          </p>
        </div>

      </div>
    </>
  )
}