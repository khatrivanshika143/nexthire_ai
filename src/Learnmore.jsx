import React, { useEffect, useRef } from "react";

const Learnmore = () => {
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    sectionsRef.current.forEach((sec) => {
      if (sec) observer.observe(sec);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-container">

      {/* Animated Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* HERO SECTION */}
      <section 
        className="hero-section hidden" 
        ref={(el) => (sectionsRef.current[0] = el)}
      >
        <h1>NextHire AI</h1>
        <p>
          Smarter Hiring. Intelligent Interviews. Better Talent Decisions.
        </p>
      </section>

      {/* WHAT IS NEXTHIRE */}
      <section 
        className="content-card hidden" 
        ref={(el) => (sectionsRef.current[1] = el)}
      >
        <h2>What is NextHire AI?</h2>
        <p>
          NextHire AI is an AI-powered interview and hiring platform that 
          helps companies and job seekers connect in a smarter way.
        </p>
        <p>
          It uses Artificial Intelligence to screen resumes, conduct interviews, 
          and evaluate skills quickly and accurately. The platform reduces 
          manual effort and makes the hiring process faster, fairer, and more efficient.
        </p>
        <p>
          NextHire AI combines human decision-making with intelligent automation 
          to improve talent acquisition.
        </p>
      </section>

      {/* HOW TO USE */}
      <section 
        className="content-card hidden" 
        ref={(el) => (sectionsRef.current[2] = el)}
      >
        <h2>How to Use NextHire AI?</h2>
        <ul>
          <li>Register or log in to your account</li>
          <li>Choose your role (Company/Recruiter or Candidate)</li>
          <li>Recruiters upload job details and screen resumes</li>
          <li>Candidates select job roles and practice AI interviews</li>
          <li>Receive instant feedback, scores, and reports</li>
        </ul>
        <p>
          The platform guides users step-by-step — no technical knowledge required.
        </p>
      </section>

      {/* HOW IT HELPS */}
      <section 
        className="content-card hidden" 
        ref={(el) => (sectionsRef.current[3] = el)}
      >
        <h2>How NextHire AI Helps You?</h2>

        <div className="two-columns">
          <div>
            <h3>For Companies</h3>
            <ul>
              <li>Automatically screens CVs in seconds</li>
              <li>Conducts AI-based interviews</li>
              <li>Provides skill evaluation reports</li>
              <li>Saves time and recruitment costs</li>
              <li>Ensures fair, data-driven decisions</li>
            </ul>
          </div>

          <div>
            <h3>For Candidates</h3>
            <ul>
              <li>Practice real interview questions</li>
              <li>Improve communication & confidence</li>
              <li>Get instant performance feedback</li>
              <li>Identify strengths & weaknesses</li>
              <li>Prepare better for real interviews</li>
            </ul>
          </div>
        </div>
      </section>

      {/* HOW TO ENROLL */}
      <section 
        className="content-card hidden" 
        ref={(el) => (sectionsRef.current[4] = el)}
      >
        <h2>How to Enroll in NextHire AI?</h2>
        <ol>
          <li>Visit the NextHire AI website</li>
          <li>Click on the Register button</li>
          <li>Fill in your details (Name, Email, Password, Role)</li>
          <li>Verify your account</li>
          <li>Log in and start using the platform</li>
        </ol>
        <p>
          Companies can also choose a subscription plan based on their hiring needs.
        </p>
      </section>

      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'Inter', sans-serif;
        }

        .about-container {
          min-height: 100vh;
          padding: 100px 80px;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          position: relative;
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

        /* Hero */
        .hero-section {
          text-align: center;
          margin-bottom: 80px;
        }

        .hero-section h1 {
          font-size: 50px;
          margin-bottom: 20px;
        }

        .hero-section p {
          font-size: 20px;
          opacity: 0.9;
        }

        /* Cards */
        .content-card {
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(15px);
          padding: 50px;
          border-radius: 25px;
          margin-bottom: 50px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.25);
          transition: 0.5s;
        }

        .content-card:hover {
          transform: translateY(-10px);
        }

        .content-card h2 {
          margin-bottom: 20px;
          font-size: 30px;
        }

        .content-card h3 {
          margin-bottom: 15px;
          margin-top: 20px;
        }

        .content-card p {
          line-height: 1.7;
          margin-bottom: 15px;
        }

        ul, ol {
          margin-left: 20px;
          line-height: 1.8;
        }

        .two-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
        }

        /* Scroll Animation */
        .hidden {
          opacity: 0;
          transform: translateY(60px);
          transition: all 0.8s ease;
        }

        .show {
          opacity: 1;
          transform: translateY(0);
        }

        @media(max-width: 900px){
          .about-container {
            padding: 60px 20px;
          }

          .two-columns {
            grid-template-columns: 1fr;
          }

          .hero-section h1 {
            font-size: 36px;
          }
        }

      `}</style>
    </div>
  );
};

export default Learnmore;