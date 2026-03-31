import React, { useEffect, useRef } from "react";

const DataDrivenblogpage = () => {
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
        <h1>Data-Driven Talent Management with Artificial Intelligence</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 7 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
          alt="AI Data Analytics"
          className="blog-image"
        />

        <p>
          In today’s competitive market, organizations are shifting from
          intuition-based HR decisions to data-driven talent management.
          Artificial Intelligence empowers companies to collect, analyze,
          and interpret workforce data more efficiently than ever before.
        </p>

        <h3>📈 What is Data-Driven Talent Management?</h3>
        <p>
          It is the strategic use of analytics, performance metrics,
          and AI insights to make smarter decisions about hiring,
          development, promotion, and retention.
        </p>

        <ul>
          <li>✔ Objective candidate evaluation</li>
          <li>✔ Performance trend analysis</li>
          <li>✔ Skill gap detection</li>
          <li>✔ Predictive workforce planning</li>
        </ul>

        <h3>🤖 How AI Improves Talent Management</h3>
        <p>
          AI systems process large volumes of candidate and employee data
          to detect patterns that human recruiters may miss. These insights help:
        </p>

        <ul>
          <li>✔ Predict hiring success probability</li>
          <li>✔ Reduce unconscious bias</li>
          <li>✔ Identify high-potential employees</li>
          <li>✔ Improve employee engagement strategies</li>
        </ul>

        <h3>🎯 Benefits for Organizations</h3>
        <ul>
          <li>✔ Faster recruitment cycles</li>
          <li>✔ Higher quality hires</li>
          <li>✔ Reduced turnover rates</li>
          <li>✔ Data-backed decision making</li>
        </ul>

        <h3>🚀 How NextHire AI Makes It Possible</h3>
        <p>
          NextHire AI combines resume intelligence, AI-powered interviews,
          and structured scoring models to deliver transparent and reliable
          talent insights. Companies can move beyond guesswork and build
          strong teams using measurable performance data.
        </p>

        <div className="cta-section">
          <h4>Ready to implement data-driven hiring?</h4>
          <button className="cta-btn">
            Get Started with NextHire AI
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

        /* Animated Blobs */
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
          .details-wrapper {
            padding: 60px 20px;
          }

          .details-card {
            padding: 30px;
          }

          .details-card h1 {
            font-size: 24px;
          }
        }

      `}</style>
    </div>
  );
};

export default DataDrivenblogpage;