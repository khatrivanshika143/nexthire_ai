// import React from "react";

// function Plans() {
//   return (
//     <div className="plans-container">

//       {/* Animated Background */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* HERO SECTION */}
//       <section className="hero-section">
//         <h1>Try NextHire AI</h1>
//         <p>
//           Beyond speed and quality, we guarantee accessibility,
//           scalability and flexibility for modern recruitment teams.
//         </p>
       
//       </section>

//       {/* CARDS SECTION */}
//       <section className="cards-section">

//         <div className="card">
//           <div className="icon">🔍</div>
//           <h2>Generate Resume</h2>
//           <p>
//             AI-powered CV screening and interviews (15–45 minutes).
//             Configure interview modes and instantly receive complete,
//             structured evaluation reports.
//           </p>
//           <button className="card-btn">Generate Resume</button>
//         </div>

//         <div className="card">
//           <div className="icon">📊</div>
//           <h2>CV Scanning</h2>
//           <p>
//             Behavioral style mapping with reports on 13 soft skills
//             and 100+ sub-dimensions. Advanced vertical assessments
//             for potential and performance indicators.
//           </p>
//           <button className="card-btn">Upload & Scan</button>
//         </div>

//         <div className="card">
//           <div className="icon">🤖</div>
//           <h2>Suggest Jobs</h2>
//           <p>
//            Is an intelligent virtual assistant designed to support candidates for job.
//            Helps candidate perform better in competitive hiring process.
//            Gives structured evaluation reports.
//           </p>
//           <button className="card-btn">View Jobs</button>
//         </div>

//       </section>

//       <style>{`

//         * {
//           box-sizing: border-box;
//         }

//         body {
//           margin: 0;
//           font-family: 'Inter', sans-serif;
//         }

//         .plans-container {
//           position: relative;
//           overflow: hidden;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           color: white;
//           min-height: 100vh;
//         }

//         /* Animated Blobs */
//         .blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(100px);
//           opacity: 0.4;
//           animation: float 12s infinite alternate ease-in-out;
//         }

//         .blob1 {
//           width: 500px;
//           height: 500px;
//           background: #ffffff;
//           top: -150px;
//           left: -150px;
//         }

//         .blob2 {
//           width: 400px;
//           height: 400px;
//           background: #dff5f0;
//           bottom: -150px;
//           right: -100px;
//         }

//         @keyframes float {
//           from { transform: translateY(0px); }
//           to { transform: translateY(60px); }
//         }

//         /* HERO */
//         .hero-section {
//           text-align: center;
//           padding: 140px 20px 80px;
//           animation: fadeUp 1.2s ease;
//         }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(40px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .hero-section h1 {
//           font-size: 64px;
//           margin-bottom: 25px;
//         }

//         .hero-section p {
//           font-size: 18px;
//           max-width: 700px;
//           margin: 0 auto 40px;
//           opacity: 0.9;
//           line-height: 1.6;
//         }

//         .primary-btn {
//           background: white;
//           color: #5f7c8a;
//           border: none;
//           padding: 16px 45px;
//           border-radius: 40px;
//           font-size: 16px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .primary-btn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 0 20px rgba(255,255,255,0.7);
//         }

//         /* CARDS */
//         .cards-section {
//           display: flex;
//           justify-content: center;
//           gap: 40px;
//           padding: 80px 10%;
//           flex-wrap: wrap;
//         }

//         .card {
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(15px);
//           padding: 50px 30px;
//           border-radius: 25px;
//           width: 320px;
//           text-align: center;
//           transition: 0.4s;
//           box-shadow: 0 10px 40px rgba(0,0,0,0.2);
//           animation: fadeUp 1.5s ease;
//         }

//         .card:hover {
//           transform: translateY(-15px);
//           box-shadow: 0 20px 60px rgba(0,0,0,0.3);
//         }

//         .icon {
//           font-size: 40px;
//           margin-bottom: 25px;
//         }

//         .card h2 {
//           margin-bottom: 20px;
//           font-size: 22px;
//         }

//         .card p {
//           font-size: 15px;
//           line-height: 1.7;
//           opacity: 0.9;
//           margin-bottom: 25px;
//         }

//         .card-btn {
//           background: white;
//           color: #5f7c8a;
//           border: none;
//           padding: 10px 25px;
//           border-radius: 25px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .card-btn:hover {
//           background: #f1f1f1;
//           transform: scale(1.05);
//         }

//         /* Responsive */
//         @media(max-width: 900px) {
//           .hero-section h1 {
//             font-size: 40px;
//           }

//           .cards-section {
//             padding: 50px 20px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// }

// export default Plans;












import React from "react";
import { useNavigate } from "react-router-dom";

function Plans() {

  const navigate = useNavigate();

  return (

    <div className="plans-container">

      {/* Animated Background */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* HERO SECTION */}

      <section className="hero-section">

        <h1>Try NextHire AI</h1>

        <p>
          Beyond speed and quality, we guarantee accessibility,
          scalability and flexibility for modern recruitment teams.
        </p>

      </section>


      {/* CARDS SECTION */}

      <section className="cards-section">


        {/* GENERATE RESUME */}

        <div className="card">

          <div className="icon">🔍</div>

          <h2>Generate Resume</h2>

          <p>
            AI-powered CV screening and interviews (15–45 minutes).
            Configure interview modes and instantly receive complete,
            structured evaluation reports.
          </p>

          <button
            className="card-btn"
            onClick={() => navigate("/generate-resume")}
          >
            Generate Resume
          </button>

        </div>


        {/* CV SCANNING */}

        <div className="card">

          <div className="icon">📊</div>

          <h2>CV Scanning</h2>

          <p>
            Behavioral style mapping with reports on 13 soft skills
            and 100+ sub-dimensions. Advanced vertical assessments
            for potential and performance indicators.
          </p>

          <button
            className="card-btn"
            onClick={() => navigate("/cv-scanning")}
          >
            Upload & Scan
          </button>

        </div>


        {/* JOB SUGGESTION */}

        <div className="card">

          <div className="icon">🤖</div>

          <h2>Suggest Jobs</h2>

          <p>
            Intelligent virtual assistant designed to support candidates
            for job opportunities and improve performance in competitive
            hiring processes with structured evaluation insights.
          </p>

          <button
            className="card-btn"
            onClick={() => navigate("/job-suggestions")}
          >
            View Jobs
          </button>

        </div>


      </section>


      {/* CSS */}

      <style>{`

* {
box-sizing:border-box;
}

body {
margin:0;
font-family:'Inter',sans-serif;
}

.plans-container{
position:relative;
overflow:hidden;
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
color:white;
min-height:100vh;
}

/* BLOBS */

.blob{
position:absolute;
border-radius:50%;
filter:blur(100px);
opacity:.4;
animation:float 12s infinite alternate ease-in-out;
}

.blob1{
width:500px;
height:500px;
background:#ffffff;
top:-150px;
left:-150px;
}

.blob2{
width:400px;
height:400px;
background:#dff5f0;
bottom:-150px;
right:-100px;
}

@keyframes float{
from{transform:translateY(0px);}
to{transform:translateY(60px);}
}

/* HERO */

.hero-section{
text-align:center;
padding:140px 20px 80px;
animation:fadeUp 1.2s ease;
}

@keyframes fadeUp{
from{opacity:0;transform:translateY(40px);}
to{opacity:1;transform:translateY(0);}
}

.hero-section h1{
font-size:64px;
margin-bottom:25px;
}

.hero-section p{
font-size:18px;
max-width:700px;
margin:0 auto 40px;
opacity:.9;
line-height:1.6;
}

/* CARDS */

.cards-section{
display:flex;
justify-content:center;
gap:40px;
padding:80px 10%;
flex-wrap:wrap;
}

.card{
background:rgba(255,255,255,.15);
backdrop-filter:blur(15px);
padding:50px 30px;
border-radius:25px;
width:320px;
text-align:center;
transition:.4s;
box-shadow:0 10px 40px rgba(0,0,0,.2);
animation:fadeUp 1.5s ease;
}

.card:hover{
transform:translateY(-15px);
box-shadow:0 20px 60px rgba(0,0,0,.3);
}

.icon{
font-size:40px;
margin-bottom:25px;
}

.card h2{
margin-bottom:20px;
font-size:22px;
}

.card p{
font-size:15px;
line-height:1.7;
opacity:.9;
margin-bottom:25px;
}

.card-btn{
background:white;
color:#5f7c8a;
border:none;
padding:10px 25px;
border-radius:25px;
cursor:pointer;
transition:.3s;
}

.card-btn:hover{
background:#f1f1f1;
transform:scale(1.05);
}

/* RESPONSIVE */

@media(max-width:900px){

.hero-section h1{
font-size:40px;
}

.cards-section{
padding:50px 20px;
}

}

`}</style>

    </div>
  );
}

export default Plans;