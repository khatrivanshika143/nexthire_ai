import React from "react";

function Quoteplan() {
  const quotes = [
    {
      title: "Professional & Powerful",
      text: "NextHire AI – Transforming hiring with intelligent automation and smarter interview experiences."
    },
    {
      title: "Modern & Simple",
      text: "Hire smarter, faster, and better with AI-powered recruitment."
    },
    {
      title: "Inspiring",
      text: "Empowering careers and recruitment through intelligent innovation."
    },
    {
      title: "Tech-Focused",
      text: "From resume screening to interview success – powered entirely by AI."
    },
    {
      title: "Premium SaaS Style",
      text: "Redefining talent acquisition with precision, speed, and AI intelligence."
    }
  ];

  return (
    <div className="quote-wrapper">

      {/* Floating Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="container">
        <h1 className="main-title">NextHire AI Taglines</h1>
        <p className="subtitle">
          Powerful messaging options crafted for modern AI-driven recruitment platforms.
        </p>

        <div className="quotes-grid">
          {quotes.map((quote, index) => (
            <div className="quote-card" key={index}>
              <div className="quote-title">🔹 {quote.title}</div>
              <div className="quote-text">{quote.text}</div>
            </div>
          ))}
        </div>

        <div className="cta-section">
          <button className="cta-btn">Use This Tagline</button>
        </div>
      </div>

      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        .quote-wrapper {
          min-height: 100vh;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 100px 20px;
          position: relative;
          overflow: hidden;
          color: white;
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

        .container {
          width: 100%;
          max-width: 1200px;
          text-align: center;
          z-index: 2;
        }

        .main-title {
          font-size: 42px;
          font-weight: 600;
          margin-bottom: 15px;
          animation: fadeDown 1s ease;
        }

        .subtitle {
          font-size: 18px;
          color: #e6f0f2;
          margin-bottom: 60px;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
          animation: fadeUp 1.2s ease;
        }

        .quotes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
        }

        .quote-card {
          background: rgba(255, 255, 255, 0.15);
          padding: 30px;
          border-radius: 20px;
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255,255,255,0.25);
          transition: 0.4s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .quote-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.35);
          border: 1px solid #ffffff;
        }

        .quote-title {
          font-size: 16px;
          margin-bottom: 15px;
          font-weight: 600;
        }

        .quote-text {
          font-size: 18px;
          line-height: 1.6;
          color: #f5f9fa;
        }

        /* CTA Button */
        .cta-section {
          margin-top: 60px;
        }

        .cta-btn {
          padding: 14px 40px;
          border-radius: 30px;
          border: none;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          transition: 0.4s;
        }

        .cta-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        /* Animations */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 28px;
          }

          .subtitle {
            font-size: 15px;
          }

          .quote-text {
            font-size: 16px;
          }
        }

      `}</style>
    </div>
  );
}

export default Quoteplan;