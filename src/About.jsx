// import React, { useEffect } from "react";

// const About = () => {

//   useEffect(() => {
//     const elements = document.querySelectorAll(".fade-in");
//     elements.forEach((el, i) => {
//       setTimeout(() => {
//         el.classList.add("show");
//       }, i * 200);
//     });
//   }, []);

//   return (
//     <div className="about-wrapper">

//       {/* Floating Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Hero Section */}
//       <section className="about-hero fade-in">
//         <h1>NEXTHIRE.AI</h1>
//         <p className="tagline">NextGen Talent Acquisition</p>

//         <p className="description">
//           Innovation that makes the difference.
//         </p>

//         <p className="description">
//           Let's move together towards the new generation of Talent Acquisition.
//         </p>
//       </section>

//       {/* Mission Section */}
//       <section className="about-mission fade-in">
//         <h2>About Us</h2>
//         <p>
//           NextHire AI is built to transform how companies hire and assess talent.
//           We combine artificial intelligence with human intelligence to create
//           structured, unbiased, and efficient hiring experiences.
//         </p>

//         <p>
//           Our mission is to empower organizations with real-time insights,
//           deep behavioral analysis, and scalable talent solutions.
//         </p>
//       </section>

//       {/* Center Feedback Button */}
//       <div className="feedback-section fade-in">
//         <button className="feedback-btn">
//           Give Your Feedback
//         </button>
//       </div>

//       {/* Footer Section */}
//       <footer className="about-footer fade-in">

//         <div className="footer-left">
//           <h3>NEXTHIRE.AI</h3>
//           <p>Innovation that makes the difference.</p>
//           <p>Let's move together towards the new generation of Talent Acquisition</p>
//         </div>

//         <div className="footer-links">
//           <div>
//             <h4>About Us</h4>
//             <p>Services</p>
//             <p>Plans</p>
//             <p>Blog</p>
//             <p>Contacts</p>
//             <p>Login</p>
//           </div>

//           <div>
//             <h4>Info</h4>
//             <p>Work with us</p>
//             <p>Terms and Conditions</p>
//           </div>

//           <div>
//             <h4>FAQ</h4>
//             <p>How does AI Interview work?</p>
//             <p>What are implementation times?</p>
//             <p>How is data security ensured?</p>
//             <p>What support is included?</p>
//             <p>Integration with ATS?</p>
//             <p>How is ROI calculated?</p>
//           </div>
//         </div>

//         <div className="footer-bottom">
//           © 2026 MAFG Srl – Milan – VAT no. 13612180961
//           <br />
//           info@nexthire-ai.com
//           <br />
//           <span>Privacy Policy</span> | <span>User Privacy Policy</span> | <span>Cookie Policy</span>
//         </div>

//       </footer>

//       <style>{`

//         body {
//           margin: 0;
//           font-family: 'Inter', sans-serif;
//         }

//         .about-wrapper {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           color: white;
//           position: relative;
//           overflow-x: hidden;
//           padding: 80px 40px;
//         }

//         /* Floating Blobs */
//         .blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(120px);
//           opacity: 0.4;
//           animation: float 10s infinite alternate ease-in-out;
//         }

//         .blob1 {
//           width: 400px;
//           height: 400px;
//           background: white;
//           top: -100px;
//           left: -100px;
//         }

//         .blob2 {
//           width: 300px;
//           height: 300px;
//           background: #dff5f0;
//           bottom: -100px;
//           right: -100px;
//         }

//         @keyframes float {
//           from { transform: translateY(0); }
//           to { transform: translateY(60px); }
//         }

//         /* Hero */
//         .about-hero {
//           text-align: center;
//           margin-bottom: 80px;
//         }

//         .about-hero h1 {
//           font-size: 48px;
//           margin-bottom: 10px;
//         }

//         .tagline {
//           font-size: 16px;
//           opacity: 0.8;
//           margin-bottom: 30px;
//         }

//         .description {
//           font-size: 20px;
//           margin: 10px 0;
//         }

//         /* Mission */
//         .about-mission {
//           max-width: 900px;
//           margin: auto;
//           text-align: center;
//           margin-bottom: 80px;
//         }

//         .about-mission h2 {
//           font-size: 32px;
//           margin-bottom: 20px;
//         }

//         .about-mission p {
//           font-size: 18px;
//           line-height: 1.7;
//           margin-bottom: 20px;
//         }

//         /* Feedback Button */
//         .feedback-section {
//           text-align: center;
//           margin-bottom: 100px;
//         }

//         .feedback-btn {
//           background: linear-gradient(135deg, #ffffff, #dff5f0);
//           color: #5f7c8a;
//           border: none;
//           padding: 16px 40px;
//           font-size: 18px;
//           font-weight: 600;
//           border-radius: 40px;
//           cursor: pointer;
//           transition: 0.4s;
//         }

//         .feedback-btn:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 15px 40px rgba(0,0,0,0.3);
//         }

//         /* Footer */
//         .about-footer {
//           margin-top: 80px;
//         }

//         .footer-left {
//           margin-bottom: 40px;
//         }

//         .footer-links {
//           display: flex;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           margin-bottom: 40px;
//         }

//         .footer-links div {
//           min-width: 200px;
//         }

//         .footer-links h4 {
//           margin-bottom: 15px;
//         }

//         .footer-links p {
//           margin-bottom: 10px;
//           cursor: pointer;
//           opacity: 0.9;
//         }

//         .footer-links p:hover {
//           opacity: 1;
//           text-decoration: underline;
//         }

//         .footer-bottom {
//           text-align: center;
//           font-size: 14px;
//           opacity: 0.8;
//           margin-top: 40px;
//         }

//         .footer-bottom span {
//           cursor: pointer;
//           text-decoration: underline;
//           margin: 0 10px;
//         }

//         /* Fade Animation */
//         .fade-in {
//           opacity: 0;
//           transform: translateY(40px);
//           transition: all 0.8s ease;
//         }

//         .fade-in.show {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         @media (max-width: 900px) {
//           .footer-links {
//             flex-direction: column;
//             gap: 30px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// };

// export default About;










import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const About = () => {

  const navigate = useNavigate();

  useEffect(() => {

    const elements = document.querySelectorAll(".fade-in");

    elements.forEach((el, i) => {

      setTimeout(() => {

        el.classList.add("show");

      }, i * 200);

    });

  }, []);

  return (

    <div className="about-wrapper">

      {/* BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* HERO */}

      <section className="about-hero fade-in">

        <h1
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          NEXTHIRE.AI
        </h1>

        <p className="tagline">
          NextGen Talent Acquisition
        </p>

        <p className="description">
          Innovation that makes the difference.
        </p>

        <p className="description">
          Let's move together towards the new generation of Talent Acquisition.
        </p>

      </section>


      {/* MISSION */}

      <section className="about-mission fade-in">

        <h2>About Us</h2>

        <p>
          NextHire AI transforms hiring using artificial intelligence and
          structured behavioral insights to help organizations make smarter
          talent decisions.
        </p>

        <p>
          Our mission is to empower companies with scalable, unbiased,
          and data-driven recruitment experiences.
        </p>

      </section>


      {/* FEEDBACK BUTTON */}

      <div className="feedback-section fade-in">

        <button
          className="feedback-btn"
          onClick={() => navigate("/feedback")}
        >

          Give Your Feedback

        </button>

      </div>


      {/* FOOTER */}

      <footer className="about-footer fade-in">


        {/* LEFT */}

        <div className="footer-left">

          <h3
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/")}
          >

            NEXTHIRE.AI

          </h3>

          <p>Innovation that makes the difference.</p>

          <p>
            Let's move together towards the new generation of Talent Acquisition
          </p>

        </div>


        {/* LINKS */}

        <div className="footer-links">


          {/* ABOUT COLUMN */}

          <div>

            <h4>About Us</h4>

            <p onClick={() => navigate("/services")}>
              Services
            </p>

            <p onClick={() => navigate("/plans")}>
              Plans
            </p>

            <p onClick={() => navigate("/blog")}>
              Blog
            </p>

            <p onClick={() => navigate("/contact")}>
              Contacts
            </p>

            <p onClick={() => navigate("/login")}>
              Login
            </p>

          </div>


          {/* INFO COLUMN */}

          <div>

            <h4>Info</h4>

            <p onClick={() => navigate("/careers")}>
              Work with us
            </p>

            <p onClick={() => navigate("/terms")}>
              Terms and Conditions
            </p>

          </div>


          {/* FAQ COLUMN */}

          <div>

            <h4>FAQ</h4>

            <p onClick={() => navigate("/faq")}>
              How does AI Interview work?
            </p>

            <p onClick={() => navigate("/faq")}>
              What are implementation times?
            </p>

            <p onClick={() => navigate("/faq")}>
              How is data security ensured?
            </p>

            <p onClick={() => navigate("/faq")}>
              What support is included?
            </p>

            <p onClick={() => navigate("/faq")}>
              Integration with ATS?
            </p>

            <p onClick={() => navigate("/faq")}>
              How is ROI calculated?
            </p>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          © 2026 NextHire AI

          <br />

          info@nexthire-ai.com

          <br />

          <span onClick={() => navigate("/privacy-policy")}>
            Privacy Policy
          </span>

          |

          <span onClick={() => navigate("/user-privacy-policy")}>
            User Privacy Policy
          </span>

          |

          <span onClick={() => navigate("/cookie-policy")}>
            Cookie Policy
          </span>

        </div>

      </footer>


      {/* CSS */}

      <style>{`

body{
margin:0;
font-family:'Inter',sans-serif;
}

.about-wrapper{
min-height:100vh;
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
color:white;
position:relative;
overflow-x:hidden;
padding:80px 40px;
}

/* BLOBS */

.blob{
position:absolute;
border-radius:50%;
filter:blur(120px);
opacity:.4;
animation:float 10s infinite alternate ease-in-out;
}

.blob1{
width:400px;
height:400px;
background:white;
top:-100px;
left:-100px;
}

.blob2{
width:300px;
height:300px;
background:#dff5f0;
bottom:-100px;
right:-100px;
}

@keyframes float{
from{transform:translateY(0);}
to{transform:translateY(60px);}
}

/* HERO */

.about-hero{
text-align:center;
margin-bottom:80px;
}

.about-hero h1{
font-size:48px;
margin-bottom:10px;
cursor:pointer;
}

.tagline{
font-size:16px;
opacity:.8;
margin-bottom:30px;
}

.description{
font-size:20px;
margin:10px 0;
}

/* MISSION */

.about-mission{
max-width:900px;
margin:auto;
text-align:center;
margin-bottom:80px;
}

.about-mission h2{
font-size:32px;
margin-bottom:20px;
}

.about-mission p{
font-size:18px;
line-height:1.7;
margin-bottom:20px;
}

/* BUTTON */

.feedback-section{
text-align:center;
margin-bottom:100px;
}

.feedback-btn{
background:linear-gradient(135deg,#ffffff,#dff5f0);
color:#5f7c8a;
border:none;
padding:16px 40px;
font-size:18px;
font-weight:600;
border-radius:40px;
cursor:pointer;
transition:.4s;
}

.feedback-btn:hover{
transform:translateY(-5px);
box-shadow:0 15px 40px rgba(0,0,0,.3);
}

/* FOOTER */

.about-footer{
margin-top:80px;
}

.footer-links{
display:flex;
justify-content:space-between;
flex-wrap:wrap;
margin-bottom:40px;
}

.footer-links div{
min-width:200px;
}

.footer-links p{
cursor:pointer;
opacity:.9;
}

.footer-links p:hover{
opacity:1;
text-decoration:underline;
}

.footer-bottom{
text-align:center;
font-size:14px;
opacity:.8;
margin-top:40px;
}

.footer-bottom span{
cursor:pointer;
text-decoration:underline;
margin:0 10px;
}

/* ANIMATION */

.fade-in{
opacity:0;
transform:translateY(40px);
transition:.8s;
}

.fade-in.show{
opacity:1;
transform:translateY(0);
}

@media(max-width:900px){

.footer-links{
flex-direction:column;
gap:30px;
}

}

`}</style>

    </div>

  );

};

export default About;