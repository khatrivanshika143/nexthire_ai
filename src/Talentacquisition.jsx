import React, { useEffect, useRef } from "react";

const Talentacquisition = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    sectionRef.current.classList.add("show");
  }, []);

  return (
    <div className="learn-wrapper">

      {/* Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back
      </button>

      <div className="learn-card hidden" ref={sectionRef}>
        <h1>Talent Acquisition</h1>
        <p className="subtext">
          AI-powered CV screening and intelligent interview system
        </p>

        <p>
          NextHire AI modernizes recruitment through intelligent automation.
          Our platform screens CVs in seconds and conducts structured interviews
          between 15–45 minutes depending on your hiring needs.
        </p>

        <h3>🔍 Smart Resume Screening</h3>
        <ul>
          <li>✔ Automated CV parsing</li>
          <li>✔ Skill & experience matching</li>
          <li>✔ Candidate ranking system</li>
          <li>✔ Bias-reduced evaluation</li>
        </ul>

        <h3>🎤 AI-Based Interviews</h3>
        <ul>
          <li>✔ Behavioral & technical modes</li>
          <li>✔ Real-time AI suggestions</li>
          <li>✔ Communication analysis</li>
          <li>✔ Instant structured reports</li>
        </ul>

        <h3>📊 Complete Evaluation Reports</h3>
        <p>
          Receive detailed performance analytics, strengths, weaknesses,
          and hiring recommendations instantly — helping you make faster,
          smarter, and fair decisions.
        </p>

        <div className="cta-section">
          <button className="cta-btn">
            Choose Your Plan
          </button>
        </div>
      </div>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .learn-wrapper {
          min-height: 100vh;
          padding: 100px 60px;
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
          animation: float 10s infinite alternate ease-in-out;
        }

        .blob1 {
          width: 400px;
          height: 400px;
          background: white;
          top: -120px;
          left: -120px;
        }

        .blob2 {
          width: 350px;
          height: 350px;
          background: #dff5f0;
          bottom: -120px;
          right: -100px;
        }

        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(50px); }
        }

        .back-btn {
          background: rgba(255,255,255,0.2);
          border: 1px solid white;
          color: white;
          padding: 8px 18px;
          border-radius: 25px;
          cursor: pointer;
          margin-bottom: 40px;
        }

        .back-btn:hover {
          background: white;
          color: #5f7c8a;
        }

        .learn-card {
          max-width: 850px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transition: 1s;
        }

        .learn-card h1 {
          font-size: 34px;
          margin-bottom: 10px;
        }

        .subtext {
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
          text-align: center;
          margin-top: 40px;
        }

        .cta-btn {
          padding: 12px 35px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          transition: 0.3s;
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
          .learn-wrapper { padding: 60px 20px; }
          .learn-card { padding: 30px; }
          .learn-card h1 { font-size: 24px; }
        }

      `}</style>
    </div>
  );
};

export default Talentacquisition;