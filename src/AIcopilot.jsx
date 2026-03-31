import React, { useEffect, useRef } from "react";

const AIcopilot = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current.classList.add("show");
  }, []);

  return (
    <div className="copilot-wrapper">

      {/* Animated Background */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Back Button */}
      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back
      </button>

      <div className="copilot-card hidden" ref={contentRef}>
        <h1>AI Co-Pilot</h1>
        <p className="subtitle">
          Human-led interviews powered by intelligent AI support
        </p>

        <p>
          AI Co-Pilot enhances traditional human interviews by providing
          real-time suggestions, structured analysis, and objective
          performance evaluation. It preserves the human connection
          while adding scientific precision and speed.
        </p>

        <h3>🤖 Smart Question Suggestions</h3>
        <ul>
          <li>✔ Recommends best-fit questions based on job role</li>
          <li>✔ Aligns with company goals and competencies</li>
          <li>✔ Adjusts dynamically during the interview</li>
        </ul>

        <h3>📊 Real-Time Analysis</h3>
        <ul>
          <li>✔ Monitors communication clarity</li>
          <li>✔ Detects behavioral indicators</li>
          <li>✔ Tracks confidence and response structure</li>
        </ul>

        <h3>📑 Structured Evaluation Reports</h3>
        <p>
          After the interview, AI Co-Pilot generates a complete,
          data-driven evaluation report including strengths,
          improvement areas, skill ratings, and hiring recommendations.
        </p>

        <div className="cta-section">
        </div>
      </div>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .copilot-wrapper {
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

        .copilot-card {
          max-width: 900px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transition: 1s;
        }

        .copilot-card h1 {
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
          .copilot-wrapper { padding: 60px 20px; }
          .copilot-card { padding: 30px; }
          .copilot-card h1 { font-size: 24px; }
        }

      `}</style>
    </div>
  );
};

export default AIcopilot;