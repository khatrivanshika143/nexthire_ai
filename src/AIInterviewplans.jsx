import React, { useState } from "react";

const AIInterviewPlans = () => {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    {
      name: "Starter Interview",
      duration: "Up to 20 AI Interviews / month",
      monthly: 39,
      yearly: 390,
      features: [
        "Behavioral AI Interview",
        "Basic Soft Skill Analysis",
        "Instant Score Report",
        "Email Support"
      ]
    },
    {
      name: "Professional Interview",
      duration: "Up to 75 AI Interviews / month",
      monthly: 99,
      yearly: 990,
      popular: true,
      features: [
        "Behavioral + Technical Interviews",
        "13 Soft Skill Evaluation",
        "Detailed Performance Analytics",
        "Downloadable Reports",
        "Priority Support"
      ]
    },
    {
      name: "Enterprise Interview",
      duration: "Unlimited AI Interviews",
      monthly: 249,
      yearly: 2490,
      features: [
        "All Interview Types",
        "Custom Interview Creation",
        "Advanced AI Skill Benchmarking",
        "Team Dashboard Access",
        "Dedicated Account Manager"
      ]
    }
  ];

  return (
    <div className="ai-pricing-wrapper">

      {/* Background Blobs */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <h2 className="section-title">Choose Your AI Interview Plan</h2>
      <p className="section-subtitle">
        Intelligent AI Interviews for smarter hiring decisions
      </p>

      {/* Billing Toggle */}
      <div className="billing-toggle">
        <span
          className={billing === "monthly" ? "active-toggle" : ""}
          onClick={() => setBilling("monthly")}
        >
          Monthly
        </span>
        <span
          className={billing === "yearly" ? "active-toggle" : ""}
          onClick={() => setBilling("yearly")}
        >
          Yearly <small>(Save 20%)</small>
        </span>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => {
          const price =
            billing === "monthly" ? plan.monthly : plan.yearly;

          return (
            <div
              key={index}
              className={`pricing-card ${
                plan.popular ? "popular" : ""
              }`}
            >
              {plan.popular && (
                <div className="badge">Most Popular</div>
              )}

              <h3>{plan.name}</h3>

              <p className="duration">{plan.duration}</p>

              <div className="price">
                ₹{price}
                <span>
                  {" "}
                  / {billing === "monthly" ? "month" : "year"}
                </span>
              </div>

              {billing === "yearly" && (
                <p className="discount">
                  🎉 20% Discount Applied
                </p>
              )}

              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>✔ {feature}</li>
                ))}
              </ul>

              <button className="plan-btn">
                Choose Plan
              </button>
            </div>
          );
        })}
      </div>

      <style>{`

        .ai-pricing-wrapper {
          position: relative;
          min-height: 100vh;
          padding: 100px 80px;
          background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
          color: white;
          text-align: center;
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
          width: 450px;
          height: 450px;
          background: white;
          top: -120px;
          left: -120px;
        }

        .blob2 {
          width: 350px;
          height: 350px;
          background: #dff5f0;
          bottom: -120px;
          right: -100px;
        }

        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(60px); }
        }

        .section-title {
          font-size: 42px;
          margin-bottom: 10px;
        }

        .section-subtitle {
          margin-bottom: 40px;
          opacity: 0.9;
        }

        /* Toggle */
        .billing-toggle {
          display: inline-flex;
          background: rgba(255,255,255,0.2);
          border-radius: 30px;
          padding: 5px;
          margin-bottom: 60px;
        }

        .billing-toggle span {
          padding: 10px 25px;
          cursor: pointer;
          border-radius: 30px;
          transition: 0.3s;
        }

        .active-toggle {
          background: white;
          color: #5f7c8a;
          font-weight: 600;
        }

        /* Cards */
        .pricing-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 40px;
        }

        .pricing-card {
          background: rgba(255,255,255,0.15);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          padding: 45px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.25);
          transition: 0.4s;
          position: relative;
        }

        .pricing-card:hover {
          transform: translateY(-15px);
          box-shadow: 0 25px 70px rgba(0,0,0,0.35);
        }

        .popular {
          border: 2px solid white;
        }

        .badge {
          position: absolute;
          top: -15px;
          right: 25px;
          background: linear-gradient(135deg, #ffffff, #dff5f0);
          color: #5f7c8a;
          padding: 6px 18px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .duration {
          font-size: 14px;
          opacity: 0.85;
          margin-bottom: 10px;
        }

        .price {
          font-size: 34px;
          margin: 20px 0;
          font-weight: 600;
        }

        .price span {
          font-size: 14px;
          opacity: 0.8;
        }

        .discount {
          font-size: 14px;
          margin-bottom: 20px;
        }

        ul {
          list-style: none;
          padding: 0;
          margin: 25px 0;
          text-align: left;
        }

        li {
          margin-bottom: 10px;
          font-size: 15px;
        }

        /* Gradient Button */
        .plan-btn {
          width: 100%;
          padding: 14px;
          border-radius: 30px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
          color: white;
          transition: 0.4s;
        }

        .plan-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        @media(max-width: 900px){
          .ai-pricing-wrapper {
            padding: 60px 20px;
          }
        }

      `}</style>
    </div>
  );
};

export default AIInterviewPlans;