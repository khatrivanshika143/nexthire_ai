// import React, { useState } from "react";

// const Feedback = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     rating: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Feedback Submitted:", formData);
//     alert("Thank you for your feedback!");
//     setFormData({ name: "", email: "", rating: "", message: "" });
//   };

//   return (
//     <div className="feedback-wrapper">

//       {/* Animated Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       <div className="feedback-card">
//         <h2>Share Your Feedback</h2>
//         <p className="subtitle">
//           Help us improve NextHire AI experience
//         </p>

//         <form onSubmit={handleSubmit}>

//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />

//           <select
//             name="rating"
//             value={formData.rating}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Rate Your Experience</option>
//             <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
//             <option value="4">⭐⭐⭐⭐ Very Good</option>
//             <option value="3">⭐⭐⭐ Good</option>
//             <option value="2">⭐⭐ Fair</option>
//             <option value="1">⭐ Poor</option>
//           </select>

//           <textarea
//             name="message"
//             placeholder="Write your feedback..."
//             rows="4"
//             value={formData.message}
//             onChange={handleChange}
//             required
//           ></textarea>

//           <button type="submit" className="submit-btn">
//             Submit Feedback
//           </button>

//         </form>
//       </div>

//       <style>{`

//         * { box-sizing: border-box; }
//         body { margin: 0; font-family: 'Inter', sans-serif; }

//         .feedback-wrapper {
//           position: relative;
//           min-height: 100vh;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           overflow: hidden;
//           padding: 20px;
//         }

//         /* Animated Blobs */
//         .blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(120px);
//           opacity: 0.4;
//           animation: float 12s infinite alternate ease-in-out;
//         }

//         .blob1 {
//           width: 400px;
//           height: 400px;
//           background: #ffffff;
//           top: -100px;
//           left: -100px;
//         }

//         .blob2 {
//           width: 350px;
//           height: 350px;
//           background: #dff5f0;
//           bottom: -120px;
//           right: -100px;
//         }

//         @keyframes float {
//           from { transform: translateY(0); }
//           to { transform: translateY(60px); }
//         }

//         .feedback-card {
//           position: relative;
//           width: 100%;
//           max-width: 450px;
//           padding: 40px;
//           border-radius: 25px;
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(20px);
//           box-shadow: 0 15px 50px rgba(0,0,0,0.3);
//           color: white;
//           text-align: center;
//           animation: fadeUp 1s ease;
//         }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(40px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .feedback-card h2 {
//           margin-bottom: 10px;
//           font-size: 28px;
//         }

//         .subtitle {
//           margin-bottom: 30px;
//           font-size: 15px;
//           opacity: 0.9;
//         }

//         form input,
//         form select,
//         form textarea {
//           width: 100%;
//           padding: 12px 15px;
//           margin-bottom: 15px;
//           border-radius: 10px;
//           border: none;
//           outline: none;
//           font-size: 14px;
//         }

//         form textarea {
//           resize: none;
//         }

//         .submit-btn {
//           width: 100%;
//           padding: 12px;
//           border-radius: 30px;
//           border: none;
//           font-weight: 600;
//           font-size: 15px;
//           cursor: pointer;
//           color: white;
//           background: linear-gradient(135deg, #1c6f8c, #2fa6a0);
//           transition: 0.4s ease;
//         }

//         .submit-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 10px 25px rgba(0,0,0,0.3);
//         }

//         @media(max-width: 500px){
//           .feedback-card {
//             padding: 30px 20px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// };

// export default Feedback;





