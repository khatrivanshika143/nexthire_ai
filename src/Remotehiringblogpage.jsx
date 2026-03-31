import React, { useEffect, useRef } from "react";

const Remotehiringblogpage = () => {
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
        <h1>Future of Remote Hiring: Smart Digital Interviews</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 6 min read
        </p>

        {/* ✅ Updated Image */}
        <img
          src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=80"
          alt="Smart Digital Interview"
          className="blog-image"
        />

        <p>
          Remote hiring has become the new normal. Companies across the globe
          are adopting digital interview platforms to evaluate talent without
          geographical limitations. Smart digital interviews powered by AI are
          shaping the future of recruitment.
        </p>

        <h3>🌐 Why Remote Hiring is Growing</h3>
        <ul>
          <li>✔ Access to global talent pools</li>
          <li>✔ Reduced hiring costs</li>
          <li>✔ Faster recruitment cycles</li>
          <li>✔ Flexible interview scheduling</li>
        </ul>

        <p>
          Organizations are no longer restricted to local candidates.
          Remote hiring allows companies to recruit the best talent
          regardless of location.
        </p>

        <h3>🤖 What Makes Digital Interviews Smart?</h3>
        <p>
          Smart digital interviews use Artificial Intelligence to analyze:
        </p>

        <ul>
          <li>✔ Communication clarity</li>
          <li>✔ Behavioral responses</li>
          <li>✔ Confidence and tone</li>
          <li>✔ Job-role alignment</li>
        </ul>

        <p>
          AI-driven platforms provide structured evaluation reports,
          ensuring fair and data-backed decisions.
        </p>

        <h3>📊 Benefits for Recruiters</h3>
        <ul>
          <li>✔ Automated candidate screening</li>
          <li>✔ Reduced interviewer bias</li>
          <li>✔ Real-time scoring and feedback</li>
          <li>✔ Improved decision accuracy</li>
        </ul>

        <h3>🎯 Benefits for Candidates</h3>
        <ul>
          <li>✔ Flexible interview timing</li>
          <li>✔ Instant performance feedback</li>
          <li>✔ Practice with AI simulations</li>
          <li>✔ Transparent evaluation process</li>
        </ul>

        <h3>🚀 How NextHire AI Leads Remote Hiring</h3>
        <p>
          NextHire AI integrates smart digital interviews with predictive
          analytics and behavioral evaluation. Companies can assess candidates
          efficiently while maintaining a human-centric hiring approach.
        </p>

        <p>
          The future of hiring is remote, intelligent, and data-driven —
          and NextHire AI is at the forefront of this transformation.
        </p>

        <div className="cta-section">
          <h4>Ready to transform your remote hiring process?</h4>
          <button className="cta-btn">
            Start Smart Hiring Today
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

export default Remotehiringblogpage;