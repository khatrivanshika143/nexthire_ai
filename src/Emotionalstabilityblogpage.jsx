import React, { useEffect, useRef } from "react";

const Emotionalstabilityblogpage = () => {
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
          Emotional Stability, Emotional Intelligence & Leadership
        </h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 8 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
          alt="Emotional Leadership"
          className="blog-image"
        />

        <p>
          In modern workplaces, leadership is no longer defined only by
          authority or technical expertise. Emotional stability and emotional
          intelligence (EQ) are now essential qualities of successful leaders.
          Organizations that prioritize these traits experience stronger team
          performance, improved collaboration, and better decision-making.
        </p>

        <h3>🧠 What is Emotional Stability?</h3>
        <p>
          Emotional stability refers to the ability to remain calm, composed,
          and resilient under pressure. Leaders with high emotional stability:
        </p>

        <ul>
          <li>✔ Handle stress effectively</li>
          <li>✔ Stay focused during crises</li>
          <li>✔ Make rational decisions under pressure</li>
          <li>✔ Inspire confidence in their teams</li>
        </ul>

        <h3>💡 What is Emotional Intelligence?</h3>
        <p>
          Emotional Intelligence (EQ) is the ability to understand,
          manage, and respond to emotions — both your own and others’.
          It includes:
        </p>

        <ul>
          <li>✔ Self-awareness</li>
          <li>✔ Self-regulation</li>
          <li>✔ Empathy</li>
          <li>✔ Social skills</li>
          <li>✔ Motivation</li>
        </ul>

        <h3>👑 Why It Matters for Leadership</h3>
        <p>
          Leaders with strong EQ create psychologically safe environments.
          They communicate clearly, resolve conflicts effectively, and
          motivate teams with authenticity.
        </p>

        <p>
          Research shows that emotionally intelligent leaders increase
          employee engagement, retention, and productivity.
        </p>

        <h3>🤖 How NextHire AI Measures These Skills</h3>
        <p>
          NextHire AI evaluates emotional stability and leadership potential
          through AI-powered behavioral interviews and structured scoring.
        </p>

        <ul>
          <li>✔ Behavioral scenario analysis</li>
          <li>✔ Communication tone evaluation</li>
          <li>✔ Stress-response assessment</li>
          <li>✔ Leadership competency scoring</li>
        </ul>

        <p>
          By combining human insight with AI precision, companies can
          identify leaders who are not just skilled — but emotionally strong
          and future-ready.
        </p>

        <div className="cta-box">
          <h4>Ready to identify emotionally intelligent leaders?</h4>
          <button className="cta-btn">
            Explore AI Interview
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

export default Emotionalstabilityblogpage;