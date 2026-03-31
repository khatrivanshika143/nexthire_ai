import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Register() {
   let navigate=useNavigate()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getPasswordStrength = () => {
    if (formData.password.length > 8) return "Strong";
    if (formData.password.length > 5) return "Medium";
    if (formData.password.length > 0) return "Weak";
    return "";
  };

const handleSubmit = (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  setError("");
  alert("Registration Successful 🚀");

  navigate("/login"); // ✅ correct redirect
};

  return (
    <div className="register-container">
      {/* Animated Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Left Branding Panel */}
      <div className="left-panel">
        <h1>NEXTHIRE.AI</h1>
        <p>
          Join the future of AI-powered Talent Acquisition.
          Create your account and get started today.
        </p>
      </div>

      {/* Right Register Panel */}
      <div className="right-panel">
        <div className="register-form" onSubmit={handleSubmit}>
          <h2>Create Account</h2>
          <p className="subtitle">Register to access your dashboard</p>

          {error && <div className="error">{error}</div>}

          <div className="input-group">
            <input
              type="text"
              name="name"
              placeholder=" "
              onChange={handleChange}
              required
            />
            <label>Full Name</label>
          </div>

          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder=" "
              onChange={handleChange}
              required
            />
            <label>Email Address</label>
          </div>

          <div className="input-group">
            <select
              name="role"
              onChange={handleChange}
              required
              defaultValue=""
            >
              <option value="" disabled>Select Role</option>
               <option value="Student">Student</option>
             <option value="working Proffesion">Working Proffesion</option>
            </select>
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder=" "
              onChange={handleChange}
              required
            />
            <label>Create Password</label>
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {formData.password && (
            <div className={`strength ${getPasswordStrength().toLowerCase()}`}>
              Password Strength: {getPasswordStrength()}
            </div>
          )}

          <div className="input-group">
            <input
              type="password"
              name="confirmPassword"
              placeholder=" "
              onChange={handleChange}
              required
            />
            <label>Confirm Password</label>
          </div>

          {/* <button type="submit" className="register-btn">
            Register
          </button> */}
<button type="submit">Register</button>
          <p className="login-text">
  Already have an account? 
  <Link to="/login">Login</Link>
</p>

        </div>
      </div>

      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .register-container {
          position: relative;
          display: flex;
          height: 100vh;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          overflow: hidden;
        }

        /* Animated Background */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          opacity: 0.5;
          animation: float 10s infinite alternate ease-in-out;
        }

        .blob1 {
          width: 400px;
          height: 400px;
          background: #ffffff;
          top: -100px;
          left: -100px;
        }

        .blob2 {
          width: 350px;
          height: 350px;
          background: #dff5f0;
          bottom: -100px;
          right: -100px;
        }

        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(50px); }
        }

        .left-panel {
          flex: 1;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 60px;
          animation: slideLeft 1s ease;
        }

        @keyframes slideLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .left-panel h1 { font-size: 42px; margin-bottom: 20px; }

        .right-panel {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          animation: slideRight 1s ease;
        }

        @keyframes slideRight {
          from { opacity: 0; transform: translateX(50px); }
          to { opacity: 1; transform: translateX(0); }
        }

        .register-form {
          width: 100%;
          max-width: 420px;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(15px);
          padding: 40px;
          border-radius: 20px;
          color: white;
          box-shadow: 0 10px 40px rgba(255, 255, 255, 0);
          transition: 0.3s;
        }

        .register-form:hover {
          transform: translateY(-5px);
        }

        .input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .input-group input,
        .input-group select {
          width: 100%;
          padding: 12px;
          border: none;
          border-bottom: 2px solid rgba(255,255,255,0.6);
          background: transparent;
          color: white;
          outline: none;
        }

        .input-group label {
          position: absolute;
          top: 12px;
          left: 10px;
          font-size: 14px;
          color: rgb(255, 253, 253);
          transition: 0.3s;
        }

        .input-group input:focus + label,
        .input-group input:not(:placeholder-shown) + label {
          top: -10px;
          font-size: 12px;
          color: white;
        }

        .toggle-password {
          position: absolute;
          right: 0;
          top: 12px;
          cursor: pointer;
          font-size: 12px;
        }

        .strength {
          font-size: 13px;
          margin-bottom: 10px;
        }

        .strength.weak { color: #ff4d4d; }
        .strength.medium { color: #ffd633; }
        .strength.strong { color: #4CAF50; }

        .register-btn {
          width: 100%;
          padding: 12px;
          border-radius: 25px;
          border: none;
          background: white;
          color: #5f7c8a;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .register-btn:hover {
          box-shadow: 0 0 20px rgba(255,255,255,0.7);
          transform: scale(1.03);
        }

        .error {
          background: rgba(255,0,0,0.2);
          padding: 8px;
          border-radius: 5px;
          margin-bottom: 15px;
        }

        .login-text {
          margin-top: 20px;
          font-size: 13px;
          text-align: center;
        }

        @media(max-width: 900px){
          .register-container { flex-direction: column; }
          .left-panel { text-align: center; padding: 30px; }
        }
      `}</style>
    </div>
  );
}

export default Register;





//  