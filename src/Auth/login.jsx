import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaLock } from "react-icons/fa";

const BASE_URL = import.meta.env.VITE_API_URL;
const LOGIN_URL = `${BASE_URL}/auth/login`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const res = await axios.post(LOGIN_URL, { email, password });
      const token = res?.data?.token || res?.data?.accessToken;
      const role = res?.data?.user?.role || res?.data?.role;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("auth_token", token);
      }

      if (role) {
        localStorage.setItem("role", role);
      }

      if (role === "admin") navigate("/adminhome");
      if (role === "doctor") navigate("/doctorhome");
      if (role === "patient") navigate("/patienthome");
      if (role === "receptionist") navigate("/receptionisthome");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .login-bg {
          min-height: 100vh;
          background: linear-gradient(135deg, #d4f5e9, #f0fff7);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          max-width: 380px;
          padding: 30px;
          border-radius: 15px;
          background: #ffffff;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          animation: fadeIn 0.6s ease-in-out;
        }

        .clinic-title {
          text-align: center;
          color: #198754;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .input-group {
          display: flex;
          align-items: center;
          margin-bottom: 15px;
        }

        .input-group-text {
          padding: 10px 12px;
          background-color: #e9f7ef;
          border-radius: 8px 0 0 8px;
          border: none;
        }

        .form-control {
          width: 100%;
          padding: 10px;
          border: none;
          background-color: #f8f9fa;
          border-radius: 0 8px 8px 0;
          transition: 0.3s;
        }

        .form-control:focus {
          outline: none;
          box-shadow: 0 0 5px rgba(25, 135, 84, 0.4);
          background-color: #ffffff;
        }

        .btn-clinic {
          width: 100%;
          background: linear-gradient(135deg, #20c997, #198754);
          color: white;
          border: none;
          padding: 10px;
          font-weight: 500;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-clinic:hover {
          background: linear-gradient(135deg, #198754, #157347);
          transform: translateY(-1px);
        }

        .alert {
          background-color: #f8d7da;
          color: #842029;
          padding: 8px;
          border-radius: 6px;
          text-align: center;
          margin-bottom: 10px;
          font-size: 14px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="login-bg">
        <div className="login-card">
          <h3 className="clinic-title">🏥 Clinic Login</h3>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <span className="input-group-text">
                <FaEnvelope />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <span className="input-group-text">
                <FaLock />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="alert">{error}</div>}

            <button type="submit" className="btn-clinic">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}