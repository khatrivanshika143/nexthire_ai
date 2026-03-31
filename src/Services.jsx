import React from "react";

function Services() {
  return (
    <div style={styles.container}>

      {/* HERO SECTION */}
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          <h1 style={styles.mainHeading}>
            We improve Talent Acquisition creating value for both companies and candidates
          </h1>

          <p style={styles.subText}>
            Companies gain access to a complete set of insights on every talent,
            enabling more conscious and informed decisions.
          </p>

          <p style={styles.subText}>
            Candidates are evaluated with greater accuracy thanks to more
            thorough, high-quality assessments.
          </p>

          <h3 style={styles.highlight}>
            No more limits of time or resources.
          </h3>

          <button className="gradient-btn">
            Try Our Services
          </button>
        </div>
      </section>

      {/* GENERATE RESUME */}
      <section style={styles.sectionLight}>
        <div style={styles.sectionContent}>
          <h2 style={styles.heading}>GENERATE RESUME</h2>

          <p style={styles.paragraph}>
            The way you would do it, only infinitely faster.
          </p>

          <p style={styles.paragraph}>
            NEXTHIRE screening is the new generation of CV analysis.
            It understands your instructions and evaluates each CV holistically.
          </p>

          <ul style={styles.list}>
            <li>Zero keywords – follows your criteria</li>
            <li>Scoring + explanation</li>
            <li>Thousands of CVs per second</li>
          </ul>

          <button className="gradient-btn">
            Generate
          </button>
        </div>
      </section>

      {/* CV SCANNING */}
      <section style={styles.sectionDark}>
        <div style={styles.sectionContent}>
          <h2 style={styles.headingWhite}>CV SCANNING</h2>

          <p style={styles.paragraphWhite}>
            Smart recruitment solution designed to automate and simplify hiring. 
          </p>

          <ul style={styles.listWhite}>
            <li>This uses AI to quick analyze and screen resume based on job requirement.</li>
            <li>This platform compares candidate resume with the job description.</li>
            <li>Enhance candidate experience.</li>
          </ul>

          <button className="gradient-btn-light">
            Scan Resume
          </button>
        </div>
      </section>

      {/* JOB SUGGESTION */}
      <section style={styles.sectionLight}>
        <div style={styles.sectionContent}>
          <h2 style={styles.heading}>JOB SUGGESTIONS</h2>

          <p style={styles.paragraph}>
            Works for smart virtual assistant that guides user.
          </p>

          <p style={styles.paragraph}>
            Preserve human interaction while gaining speed,
            structure, and scientific evaluation from AI.
          </p>

          <ul style={styles.list}>
            <li>Helps candidate perform better in competitive hiring process.</li>
            <li>Candidate can track resume and receive interview update in real time.</li>
            <li>Structured evaluation reports.</li>
          </ul>
          <button className="gradient-btn">
            Suggest Jobs
          </button>
        </div>
      </section>

      {/* Button Styles */}
      <style>{`
        .gradient-btn {
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b, #4e6b77);
          background-size: 300% 300%;
          color: white;
          border: none;
          padding: 14px 38px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s ease;
          animation: gradientMove 6s ease infinite;
        }

        .gradient-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.25);
        }

        .gradient-btn-light {
          background: linear-gradient(135deg, #ffffff, #e6f0ec);
          background-size: 300% 300%;
          color: #5f7c8a;
          border: none;
          padding: 14px 38px;
          border-radius: 40px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.4s ease;
          animation: gradientMove 6s ease infinite;
        }

        .gradient-btn-light:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(0,0,0,0.3);
        }

        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Inter, sans-serif",
    color: "#333",
  },

  heroSection: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #5f7c8a, #7f9f8b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 20px",
    color: "white",
    textAlign: "center",
  },

  heroContent: {
    maxWidth: "1000px",
  },

  mainHeading: {
    fontSize: "60px",
    fontWeight: "600",
    marginBottom: "30px",
    lineHeight: "1.2",
  },

  subText: {
    fontSize: "20px",
    opacity: 0.9,
    marginBottom: "15px",
  },

  highlight: {
    marginTop: "25px",
    fontSize: "25px",
    fontWeight: "600",
    marginBottom: "40px",
  },

  sectionLight: {
    padding: "100px 15%",
    backgroundColor: "#f8f9fa",
  },

  sectionDark: {
    padding: "100px 15%",
    backgroundColor: "#5f7c8a",
  },

  sectionContent: {
    maxWidth: "900px",
  },

  heading: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#333",
  },

  headingWhite: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "white",
  },

  paragraph: {
    fontSize: "18px",
    lineHeight: "1.7",
    marginBottom: "15px",
  },

  paragraphWhite: {
    fontSize: "18px",
    lineHeight: "1.7",
    marginBottom: "15px",
    color: "white",
  },

  list: {
    paddingLeft: "20px",
    marginBottom: "25px",
    lineHeight: "1.8",
    fontSize: "17px",
  },

  listWhite: {
    paddingLeft: "20px",
    marginBottom: "25px",
    lineHeight: "1.8",
    fontSize: "17px",
    color: "white",
  },
};

export default Services;