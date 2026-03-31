import React, { useEffect, useRef } from "react";

const SoftSkills2026blogpage = () => {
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
        <h1>The 10 Fastest-Growing Soft Skills in 2026</h1>

        <p className="meta">
          Published by NextHire AI • 2026 • 7 min read
        </p>

        <img
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
          alt="Soft Skills 2026"
          className="blog-image"
        />

        <p>
          In 2026, technical skills alone are not enough. Companies are placing
          increasing value on soft skills that drive collaboration, innovation,
          and leadership. As AI automates repetitive tasks, human-centered
          abilities are becoming the true differentiator.
        </p>

        <h3>🔥 Top 10 Fastest-Growing Soft Skills</h3>

        <ol>
          <li><strong>Emotional Intelligence</strong> – Understanding and managing emotions effectively.</li>
          <li><strong>Adaptability</strong> – Thriving in rapidly changing environments.</li>
          <li><strong>Critical Thinking</strong> – Making data-driven and logical decisions.</li>
          <li><strong>Communication Skills</strong> – Clear verbal and written interaction.</li>
          <li><strong>Leadership</strong> – Inspiring and guiding teams toward goals.</li>
          <li><strong>Collaboration</strong> – Working effectively across departments and cultures.</li>
          <li><strong>Problem-Solving</strong> – Identifying solutions creatively and efficiently.</li>
          <li><strong>Time Management</strong> – Prioritizing tasks for maximum productivity.</li>
          <li><strong>Resilience</strong> – Staying focused under pressure.</li>
          <li><strong>Growth Mindset</strong> – Continuously learning and improving.</li>
        </ol>

        <h3>📈 Why Soft Skills Matter More Than Ever</h3>
        <p>
          As organizations adopt AI-driven systems like NextHire AI,
          soft skills are becoming measurable and trackable. Behavioral
          interviews powered by AI can now evaluate communication,
          leadership potential, and emotional stability with greater accuracy.
        </p>

        <h3>🤖 AI + Soft Skills Assessment</h3>
        <p>
          Platforms like NextHire AI assess soft skills through:
        </p>

        <ul>
          <li>✔ Behavioral AI interviews</li>
          <li>✔ Communication tone analysis</li>
          <li>✔ Structured competency scoring</li>
          <li>✔ Real-time performance feedback</li>
        </ul>

        <p>
          This combination of technology and psychology helps companies
          hire candidates who are not just qualified — but future-ready.
        </p>

        <div className="cta-box">
          <h4>Want to assess soft skills smarter?</h4>
          <button className="cta-btn">
            Try NextHire AI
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

        ol {
          margin-top: 15px;
          padding-left: 20px;
        }

        li {
          margin-bottom: 10px;
        }

        ul {
          margin-top: 10px;
          padding-left: 20px;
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

export default SoftSkills2026blogpage;