import React, { useEffect, useRef } from "react";

const AIHRblogpage = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    contentRef.current.classList.add("show");
  }, []);

  return (
    // ghbkdgukeer
    <div className="blog-details-wrapper">

      {/* Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Back Button */}
      <button className="back-btn" onClick={() => window.history.back()}>
        ← Back to Blogs
      </button>

      <div className="blog-card hidden" ref={contentRef}>
        <h1>AI and HR: From Efficiency to Decision Quality</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 6 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80"
          alt="AI and HR"
          className="blog-image"
        />

        <p>
          Artificial Intelligence is transforming Human Resources — not just by
          increasing speed, but by improving the quality of hiring decisions.
          Traditional recruitment processes often rely heavily on manual
          screening, subjective evaluation, and limited data insights.
        </p>

        <h3>🚀 From Speed to Smart Decisions</h3>
        <p>
          While early HR technologies focused on automation and efficiency,
          modern AI systems like NextHire AI focus on intelligent decision-making.
          AI can analyze thousands of resumes in seconds, identify patterns,
          and evaluate candidate skills objectively.
        </p>

        <h3>📊 Data-Driven Talent Evaluation</h3>
        <p>
          AI-powered platforms evaluate candidates using structured scoring
          models, behavioral analysis, and predictive indicators. This ensures:
        </p>

        <ul>
          <li>✔ Reduced hiring bias</li>
          <li>✔ Consistent evaluation criteria</li>
          <li>✔ Improved candidate-job fit</li>
          <li>✔ Transparent scoring reports</li>
        </ul>

        <h3>🤝 Human + AI Collaboration</h3>
        <p>
          AI does not replace human recruiters — it empowers them. By handling
          repetitive screening tasks and generating insights, AI allows HR
          professionals to focus on strategic decisions, cultural fit, and
          relationship building.
        </p>

        <h3>🎯 The Future of Talent Acquisition</h3>
        <p>
          The shift from efficiency to decision quality marks the next evolution
          in HR. Companies that adopt AI-driven recruitment systems gain a
          competitive advantage through smarter, faster, and fairer hiring.
        </p>

        <div className="cta-box">
          <h4>Ready to experience smarter hiring?</h4>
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
          font-size: 38px;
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

        /* Animation */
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
            font-size: 26px;
          }
        }

      `}</style>
    </div>
  );
};

export default AIHRblogpage;