import React, { useEffect, useRef } from "react";

const Exploresolutions = () => {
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

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="discover-wrapper">

      {/* Animated Background */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Prepare Your Future Workforce with NextHire AI</h1>
          <p>
            Transform your hiring strategy with intelligent automation,
            predictive analytics, and AI-powered interview solutions.
          </p>
          <button className="primary-btn">
            Get Started Today
          </button>
        </div>
      </section>

      {/* SOLUTION 1 */}
      <section
        className="glass-section hidden"
        ref={(el) => (sectionsRef.current[0] = el)}
      >
        <h2>🔍 AI-Powered Talent Screening</h2>
        <p>
          Automatically analyze thousands of resumes in seconds.
          Identify top candidates based on skills, experience,
          and job-role alignment — without bias.
        </p>
        <ul>
          <li>✔ Resume parsing & intelligent scoring</li>
          <li>✔ Skill-based candidate ranking</li>
          <li>✔ Transparent evaluation reports</li>
        </ul>
      </section>

      {/* SOLUTION 2 */}
      <section
        className="glass-section hidden"
        ref={(el) => (sectionsRef.current[1] = el)}
      >
        <h2>🎤 Smart AI Interviews</h2>
        <p>
          Conduct structured digital interviews powered by Artificial Intelligence.
          Evaluate behavioral traits, communication, and technical knowledge
          with data-driven accuracy.
        </p>
        <ul>
          <li>✔ Behavioral & technical interviews</li>
          <li>✔ Real-time AI scoring</li>
          <li>✔ Automated feedback reports</li>
        </ul>
      </section>

      {/* SOLUTION 3 */}
      <section
        className="glass-section hidden"
        ref={(el) => (sectionsRef.current[2] = el)}
      >
        <h2>📊 Predictive Workforce Analytics</h2>
        <p>
          Plan smarter hiring strategies with predictive insights.
          Forecast workforce needs, identify skill gaps,
          and build future-ready teams.
        </p>
        <ul>
          <li>✔ Hiring demand forecasting</li>
          <li>✔ Skill gap analysis</li>
          <li>✔ Performance trend tracking</li>
        </ul>
      </section>

      {/* CTA SECTION */}
      <section
        className="cta-section hidden"
        ref={(el) => (sectionsRef.current[3] = el)}
      >
        <h2>Build a Smarter Workforce Today</h2>
        <p>
          Combine human decision-making with AI intelligence.
          Reduce hiring costs, improve quality, and scale faster.
        </p>
        
      </section>

      <style>{`

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', sans-serif; }

        .discover-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          padding-bottom: 80px;
          position: relative;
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

        /* HERO */
        .hero-section {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 0 20px;
        }

        .hero-content {
          max-width: 900px;
          animation: fadeIn 1.5s ease;
        }

        .hero-content h1 {
          font-size: 50px;
          margin-bottom: 20px;
        }

        .hero-content p {
          font-size: 20px;
          opacity: 0.9;
          margin-bottom: 40px;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Glass Sections */
        .glass-section {
          max-width: 1000px;
          margin: 80px auto;
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          padding: 60px;
          border-radius: 25px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
          transition: 0.8s;
        }

        .glass-section h2 {
          font-size: 30px;
          margin-bottom: 20px;
        }

        .glass-section p {
          font-size: 18px;
          line-height: 1.7;
          margin-bottom: 20px;
        }

        .glass-section ul {
          padding-left: 20px;
          line-height: 1.8;
        }

        /* CTA */
        .cta-section {
          text-align: center;
          margin: 100px auto;
          max-width: 900px;
        }

        .cta-section h2 {
          font-size: 36px;
          margin-bottom: 20px;
        }

        .cta-section p {
          font-size: 18px;
          margin-bottom: 30px;
        }

        /* Buttons */
        .primary-btn {
          padding: 14px 40px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          transition: 0.4s;
        }

        .primary-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .cta-btn {
          padding: 14px 40px;
          border-radius: 30px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          background: linear-gradient(135deg, #ff7e5f, #feb47b);
          color: white;
          transition: 0.4s;
        }

        .cta-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        /* Scroll Animation */
        .hidden {
          opacity: 0;
          transform: translateY(60px);
        }

        .show {
          opacity: 1;
          transform: translateY(0);
        }

        @media(max-width: 900px){
          .hero-content h1 { font-size: 32px; }
          .glass-section { margin: 40px 20px; padding: 30px; }
        }

      `}</style>
    </div>
  );
};

export default Exploresolutions;