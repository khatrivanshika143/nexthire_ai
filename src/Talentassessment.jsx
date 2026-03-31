import React, { useEffect, useRef } from "react";

const Talentassessment = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current.classList.add("show");
  }, []);

  return (
    <div className="ta-wrapper">

      {/* Animated Background */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Back Button */}
      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back
      </button>

      <div className="ta-card hidden" ref={contentRef}>
        <h1>Talent Assessment</h1>
        <p className="subtitle">
          Behavioral style mapping with 13 soft skills & 100+ sub-dimensions
        </p>

        <p>
          NextHire AI Talent Assessment evaluates candidates beyond resumes.
          Our AI-driven system analyzes behavioral patterns, emotional
          intelligence, leadership traits, and performance indicators to
          deliver deep workforce insights.
        </p>

        <h3>📊 Behavioral Style Mapping</h3>
        <ul>
          <li>✔ 13 core soft skill evaluations</li>
          <li>✔ 100+ behavioral sub-dimensions</li>
          <li>✔ Emotional intelligence analysis</li>
          <li>✔ Communication & collaboration scoring</li>
        </ul>

        <h3>📈 Advanced Vertical Assessments</h3>
        <ul>
          <li>✔ Leadership potential measurement</li>
          <li>✔ Performance prediction indicators</li>
          <li>✔ Role-specific competency mapping</li>
          <li>✔ Cultural fit analysis</li>
        </ul>

        <h3>📑 Detailed Reports</h3>
        <p>
          Instantly generate structured, easy-to-understand reports
          with graphical insights, strengths, development areas, and
          hiring recommendations — enabling smarter talent decisions.
        </p>

        <div className="cta-section">
        </div>
      </div>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .ta-wrapper {
          min-height: 100vh;
          padding: 100px 70px;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          position: relative;
          overflow: hidden;
        }

        /* Floating blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.4;
          animation: float 12s infinite alternate ease-in-out;
        }

        .blob1 {
          width: 450px;
          height: 450px;
          background: white;
          top: -150px;
          left: -150px;
        }

        .blob2 {
          width: 380px;
          height: 380px;
          background: #dff5f0;
          bottom: -120px;
          right: -100px;
        }

        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(60px); }
        }

        .back-btn {
          background: rgba(255,255,255,0.2);
          border: 1px solid white;
          color: white;
          padding: 8px 20px;
          border-radius: 25px;
          cursor: pointer;
          margin-bottom: 40px;
          transition: 0.3s;
        }

        .back-btn:hover {
          background: white;
          color: #5f7c8a;
        }

        .ta-card {
          max-width: 900px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transition: 1s;
        }

        .ta-card h1 {
          font-size: 34px;
          margin-bottom: 15px;
        }

        .subtitle {
          opacity: 0.9;
          margin-bottom: 25px;
        }

        h3 {
          margin-top: 30px;
        }

        ul {
          margin-top: 10px;
          padding-left: 20px;
        }

        li {
          margin-bottom: 8px;
        }

        .cta-section {
          margin-top: 40px;
          text-align: center;
        }

        .cta-btn {
          padding: 12px 35px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          transition: 0.4s;
        }

        .cta-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        }

        .hidden {
          opacity: 0;
          transform: translateY(50px);
        }

        .show {
          opacity: 1;
          transform: translateY(0);
        }

        @media(max-width: 768px){
          .ta-wrapper { padding: 60px 20px; }
          .ta-card { padding: 30px; }
          .ta-card h1 { font-size: 24px; }
        }

      `}</style>
    </div>
  );
};

export default Talentassessment;