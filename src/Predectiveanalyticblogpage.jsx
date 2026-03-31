import React, { useEffect, useRef } from "react";

const Predictiveanalyticblogpage= () => {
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
        <h1>How Predictive Analytics Improves Hiring Accuracy</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 6 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
          alt="Predictive Analytics"
          className="blog-image"
        />

        <p>
          Hiring decisions have traditionally relied on resumes,
          interviews, and human judgment. While experience matters,
          these methods often lead to subjective and inconsistent results.
          Predictive analytics transforms hiring by using data patterns
          to forecast candidate success.
        </p>

        <h3>📊 What is Predictive Analytics in Hiring?</h3>
        <p>
          Predictive analytics uses historical hiring data, performance
          metrics, and AI algorithms to predict which candidates are
          most likely to succeed in a role.
        </p>

        <ul>
          <li>✔ Analyzes past employee performance</li>
          <li>✔ Identifies key success indicators</li>
          <li>✔ Matches candidates with job requirements</li>
          <li>✔ Reduces hiring risks</li>
        </ul>

        <h3>🎯 How It Improves Hiring Accuracy</h3>

        <ul>
          <li>✔ Minimizes unconscious bias</li>
          <li>✔ Identifies high-potential candidates</li>
          <li>✔ Predicts long-term retention</li>
          <li>✔ Enhances skill-role alignment</li>
        </ul>

        <p>
          Instead of guessing who might perform well,
          companies can now rely on measurable insights
          and performance probability scores.
        </p>

        <h3>🚀 Benefits for Companies</h3>

        <ul>
          <li>✔ Faster decision-making</li>
          <li>✔ Lower employee turnover</li>
          <li>✔ Increased productivity</li>
          <li>✔ Cost-efficient recruitment</li>
        </ul>

        <h3>🤖 How NextHire AI Uses Predictive Analytics</h3>

        <p>
          NextHire AI combines resume intelligence, AI-based interviews,
          and behavioral analytics to generate predictive hiring insights.
          The system evaluates soft skills, communication style,
          and job-fit probability in real time.
        </p>

        <p>
          This ensures companies make smarter, data-backed hiring decisions
          while maintaining human oversight in the final selection.
        </p>

        <div className="cta-section">
          <h4>Ready to improve your hiring accuracy?</h4>
          <button className="cta-btn">
            Explore NextHire AI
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

        /* Floating Background Blobs */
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

export default Predictiveanalyticblogpage;