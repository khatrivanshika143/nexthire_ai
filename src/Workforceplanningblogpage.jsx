import React, { useEffect, useRef } from "react";

const Workforceplanningblogpage= () => {
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current.classList.add("show");
  }, []);

  return (
    <div className="details-wrapper">

      {/* Animated Background */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Back Button */}
      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back to Blogs
      </button>

      <div className="details-card hidden" ref={contentRef}>
        <h1>Workforce Planning in the Age of Automation</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 7 min read
        </p>

        {/* ✅ Your Provided Image */}
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
          alt="Workforce Planning Automation"
          className="blog-image"
        />

        <p>
          Automation is reshaping industries at an unprecedented pace.
          From AI-powered systems to robotic process automation,
          organizations are transforming how work gets done.
          Workforce planning must now adapt to this technological evolution.
        </p>

        <h3>📊 What is Workforce Planning?</h3>
        <p>
          Workforce planning is the strategic process of analyzing,
          forecasting, and planning workforce supply and demand to ensure
          the right talent is available at the right time.
        </p>

        <ul>
          <li>✔ Talent demand forecasting</li>
          <li>✔ Skill gap analysis</li>
          <li>✔ Future workforce strategy</li>
          <li>✔ Succession planning</li>
        </ul>

        <h3>🤖 The Impact of Automation</h3>
        <p>
          Automation changes job roles, eliminates repetitive tasks,
          and creates demand for new digital skills. Organizations
          must reskill and upskill employees to remain competitive.
        </p>

        <ul>
          <li>✔ Reduced manual processes</li>
          <li>✔ Increased efficiency</li>
          <li>✔ New AI-driven roles</li>
          <li>✔ Need for continuous learning</li>
        </ul>

        <h3>📈 How AI Improves Workforce Planning</h3>
        <p>
          Artificial Intelligence helps HR teams predict future talent needs,
          analyze performance data, and design data-driven workforce strategies.
        </p>

        <ul>
          <li>✔ Predictive hiring analytics</li>
          <li>✔ Real-time workforce insights</li>
          <li>✔ Performance trend monitoring</li>
          <li>✔ Strategic decision support</li>
        </ul>

        <h3>🚀 How NextHire AI Supports Smart Workforce Planning</h3>
        <p>
          NextHire AI integrates intelligent recruitment, skill evaluation,
          and predictive analytics to help organizations build future-ready teams.
          Companies can identify high-potential talent and align hiring with
          long-term strategic goals.
        </p>

        <p>
          In the age of automation, workforce planning is no longer optional —
          it is essential for sustainable growth.
        </p>

        <div className="cta-section">
          <h4>Prepare your workforce for the future.</h4>
          <button className="cta-btn">
            Discover NextHire AI Solutions
          </button>
        </div>
      </div>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .details-wrapper {
          position: relative;
          min-height: 100vh;
          padding: 100px 80px;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          overflow: hidden;
        }

        /* Floating Blobs */
        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.4;
          animation: float 12s infinite alternate ease-in-out;
        }

        .blob1 {
          width: 500px;
          height: 500px;
          background: white;
          top: -150px;
          left: -150px;
        }

        .blob2 {
          width: 400px;
          height: 400px;
          background: #dff5f0;
          bottom: -150px;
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
          padding: 10px 20px;
          border-radius: 25px;
          cursor: pointer;
          margin-bottom: 40px;
          transition: 0.3s;
        }

        .back-btn:hover {
          background: white;
          color: #5f7c8a;
        }

        .details-card {
          max-width: 900px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transition: 1s;
        }

        .details-card h1 {
          font-size: 34px;
          margin-bottom: 15px;
        }

        .meta {
          opacity: 0.85;
          margin-bottom: 30px;
        }

        .blog-image {
          width: 100%;
          border-radius: 20px;
          margin-bottom: 30px;
        }

        .details-card h3 {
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
          padding: 30px;
          border-radius: 20px;
          background: rgba(255,255,255,0.2);
        }

        .cta-btn {
          margin-top: 15px;
          padding: 12px 30px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          font-weight: 600;
          transition: 0.4s;
        }

        .cta-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .hidden {
          opacity: 0;
          transform: translateY(60px);
        }

        .show {
          opacity: 1;
          transform: translateY(0);
        }

        @media(max-width: 900px){
          .details-wrapper { padding: 60px 20px; }
          .details-card { padding: 30px; }
          .details-card h1 { font-size: 24px; }
        }

      `}</style>
    </div>
  );
};

export default Workforceplanningblogpage;