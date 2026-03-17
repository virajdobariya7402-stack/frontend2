import { Link } from 'react-router-dom'

export default function PatientHome() {
  return (
    <>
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

        .badge-patient {
          background: #d1ecf1;
          color: #055160;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 13px;
          text-transform: uppercase;
        }

        .card-ui {
          border: none;
          border-radius: 15px;
          padding: 20px;
          background: #ffffff;
          box-shadow: 0 8px 20px rgba(0,0,0,0.05);
          transition: 0.3s;
          height: 100%;
        }

        .card-ui:hover {
          transform: translateY(-5px);
        }

        .card-title {
          color: #198754;
          font-weight: 600;
          margin-bottom: 10px;
        }

        .card-text {
          color: #6c757d;
          font-size: 14px;
        }

        .btn-ui {
          background: linear-gradient(135deg, #20c997, #198754);
          color: white;
          border: none;
          padding: 6px 14px;
          border-radius: 8px;
          font-size: 14px;
          transition: 0.3s;
        }

        .btn-ui:hover {
          background: linear-gradient(135deg, #198754, #157347);
        }
      `}</style>

      <div className="dashboard container">
        <div className="header">
          <h2 className="title">🏥 Patient Dashboard</h2>
          <span className="badge-patient">Patient</span>
        </div>

        <div className="row g-4">

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card-ui">
              <h5 className="card-title">Book Appointment</h5>
              <p className="card-text">
                Choose date & time slot easily.
              </p>
              <Link className="btn-ui" to="/patient/book">
                Open
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card-ui">
              <h5 className="card-title">My Appointments</h5>
              <p className="card-text">
                View your appointment history.
              </p>
              <Link className="btn-ui" to="/patient/appointments">
                Open
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card-ui">
              <h5 className="card-title">My Prescriptions</h5>
              <p className="card-text">
                Check doctor prescriptions.
              </p>
              <Link className="btn-ui" to="/patient/prescriptions">
                Open
              </Link>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="card-ui">
              <h5 className="card-title">My Reports</h5>
              <p className="card-text">
                Access your medical reports.
              </p>
              <Link className="btn-ui" to="/patient/reports">
                Open
              </Link>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}