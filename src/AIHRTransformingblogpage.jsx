import React, { useEffect, useRef } from "react";

const AIHRTransformingblogpage = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current.classList.add("show");
  }, []);

  return (
    <div className="blog-details-wrapper">

      {/* Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Back Button */}
      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back to Blogs
      </button>

      <div className="blog-card hidden" ref={contentRef}>
        <h1>
          AI + HR: Transforming Recruiting and Why Now Is the Time
        </h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 9 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80"
          alt="AI in HR"
          className="blog-image"
        />

        <p>
          The recruitment landscape is evolving rapidly. Artificial Intelligence
          is no longer a futuristic concept — it is actively transforming how
          companies attract, assess, and hire talent.
        </p>

        <h3>🚀 Why Traditional Hiring Is No Longer Enough</h3>
        <p>
          Manual screening, biased evaluations, and time-consuming interviews
          slow down hiring and often lead to inconsistent decisions.
        </p>

        <ul>
          <li>✔ Thousands of resumes to review</li>
          <li>✔ Limited recruiter bandwidth</li>
          <li>✔ Human bias in decision-making</li>
          <li>✔ Delayed hiring timelines</li>
        </ul>

        <h3>🤖 How AI Is Changing Recruiting</h3>
        <p>
          AI-powered systems analyze data at scale, identify patterns, and
          evaluate candidates objectively.
        </p>

        <ul>
          <li>✔ Intelligent resume screening</li>
          <li>✔ Automated AI interviews</li>
          <li>✔ Skill & behavioral scoring</li>
          <li>✔ Predictive performance insights</li>
        </ul>

        <h3>📊 Data-Driven Decision Making</h3>
        <p>
          AI ensures hiring decisions are backed by measurable data instead of
          intuition alone. Recruiters gain structured reports, clear scoring
          metrics, and comparison dashboards.
        </p>

        <h3>⏳ Why Now Is the Time</h3>
        <p>
          The job market is more competitive than ever. Companies that adopt
          AI early gain:
        </p>

        <ul>
          <li>✔ Faster hiring cycles</li>
          <li>✔ Reduced recruitment costs</li>
          <li>✔ Higher-quality hires</li>
          <li>✔ Improved candidate experience</li>
        </ul>

        <p>
          Organizations delaying AI adoption risk falling behind in both
          talent acquisition speed and decision quality.
        </p>

        <h3>🔹 How NextHire AI Leads the Change</h3>
        <p>
          NextHire AI combines intelligent automation with human oversight,
          creating a balanced hiring ecosystem.
        </p>

        <ul>
          <li>✔ AI-powered CV screening in seconds</li>
          <li>✔ Structured AI interviews</li>
          <li>✔ Real-time evaluation reports</li>
          <li>✔ Bias-reduced hiring process</li>
        </ul>

        <div className="cta-box">
          <h4>Ready to transform your recruitment process?</h4>
          <button className="cta-btn">
            Explore NextHire AI
          </button>
        </div>
      </div>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .blog-details-wrapper {
          position: relative;
          min-height: 100vh;
          padding: 100px 80px;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          overflow: hidden;
        }

        /* Floating Background */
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

        .blog-card {
          max-width: 900px;
          margin: auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 50px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          transition: 1s;
        }

        .blog-card h1 {
          font-size: 36px;
          margin-bottom: 15px;
        }

        .meta {
          opacity: 0.8;
          margin-bottom: 30px;
        }

        .blog-image {
          width: 100%;
          border-radius: 20px;
          margin-bottom: 30px;
        }

        .blog-card h3 {
          margin-top: 30px;
        }

        ul {
          margin-top: 10px;
          padding-left: 20px;
        }

        li {
          margin-bottom: 8px;
        }

        .cta-box {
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
          .blog-details-wrapper {
            padding: 60px 20px;
          }

          .blog-card {
            padding: 30px;
          }

          .blog-card h1 {
            font-size: 24px;
          }
        }

      `}</style>
    </div>
  );
};

export default AIHRTransformingblogpage;