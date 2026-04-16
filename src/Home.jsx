// import React from "react";

// function Home() {
//   return (
//     <div className="home-container">

//       {/* Animated Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="logo">
//           NEXTHIRE<span>.AI</span>
//         </div>

//         <div className="navLinks">
//           <a href="#">Services</a>
//           <a href="#">Plans</a>
//           <a href="#">Blog</a>
//           <a href="#">Contact</a>
//           <a href="#">AboutUs</a>
//           <button className="loginBtn">Login</button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-left">
//           <h1>
//             Enhance Recruitment <br />
//             and Talent Assessment <br />
//             with AI
//           </h1>

//           <p>
//             NextHire AI accelerates hiring through intelligent sourcing,
//             screening, and behavioral assessment using the STAR interview method.
//             A seamless blend of Human & Artificial Intelligence.
//           </p>

//           <div className="hero-buttons">
//             <button className="primary-btn">Get Started</button>
//             <button className="secondary-btn">Learn More</button>
//           </div>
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

//         .home-container {
//           position: relative;
//           overflow: hidden;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           color: white;
//         }

//         /* Animated Background */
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

//         /* Navbar */
//         .navbar {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 25px 80px;
//           backdrop-filter: blur(10px);
//           animation: fadeDown 1s ease;
//         }

//         @keyframes fadeDown {
//           from { opacity: 0; transform: translateY(-30px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .logo {
//           font-size: 35px;
//           font-weight: bold;
//         }

//         .logo span {
//           color: #ffffff;
//         }

//         .navLinks {
//           display: flex;
//           align-items: center;
//           gap: 30px;
//         }

//         .navLinks a {
//           text-decoration: none;
//           color: white;
//           font-size: 25px;
//           transition: 0.3s;
//         }

//         .navLinks a:hover {
//           opacity: 0.7;
//         }

//         .loginBtn {
//           background: white;
//           color: #5f7c8a;
//           border: none;
//           padding: 8px 20px;
//           border-radius: 20px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .loginBtn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 0 15px rgba(255,255,255,0.6);
//         }

//         /* Hero */
//         .hero {
//           display: flex;
//           align-items: center;
//           padding: 120px 80px;
//           animation: fadeUp 1.2s ease;
//         }

//         @keyframes fadeUp {
//           from { opacity: 0; transform: translateY(40px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .hero-left {
//           max-width: 650px;
//         }

//         .hero h1 {
//           font-size: 56px;
//           line-height: 1.2;
//           margin-bottom: 25px;
//         }

//         .hero p {
//           font-size: 17px;
//           opacity: 0.9;
//           line-height: 1.7;
//           margin-bottom: 30px;
//         }

//         .hero-buttons {
//           display: flex;
//           gap: 20px;
//         }

//         .primary-btn {
//           background: white;
//           color: #5f7c8a;
//           border: none;
//           padding: 14px 28px;
//           border-radius: 30px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .primary-btn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 0 20px rgba(255,255,255,0.6);
//         }

//         .secondary-btn {
//           background: transparent;
//           border: 2px solid white;
//           color: white;
//           padding: 14px 28px;
//           border-radius: 30px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .secondary-btn:hover {
//           background: white;
//           color: #5f7c8a;
//         }

//         /* Responsive */
//         @media(max-width: 900px){
//           .navbar {
//             flex-direction: column;
//             gap: 15px;
//           }

//           .hero {
//             padding: 80px 30px;
//           }

//           .hero h1 {
//             font-size: 36px;
//           }

//           .value-section {
//             padding: 60px 30px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// }

// export default Home;










// import React from "react";

// function Home() {
//   return (
//     <div className="home-container">

//       {/* Animated Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="logo">
//           NEXTHIRE<span>.AI</span>
//         </div>

//         <div className="navLinks">
//           <a href="#">Services</a>
//           <a href="#">Plans</a>
//           <a href="#">Blog</a>
//           <a href="#">Contact</a>
//           <a href="#">AboutUs</a>
//           <button className="loginBtn">Login</button>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-left">
//           <h1>
//             Enhance Recruitment <br />
//             and Talent Assessment <br />
//             with AI
//           </h1>

//           <p>
//             NextHire AI accelerates hiring through intelligent sourcing,
//             screening, and behavioral assessment using the STAR interview method.
//             A seamless blend of Human & Artificial Intelligence.
//           </p>

//           <div className="hero-buttons">
//             <button className="primary-btn">Get Started</button>
//             <button className="secondary-btn">Learn More</button>
//           </div>
//         </div>
//       </section>

//       {/* ================= FOOTER ================= */}

//       <footer className="footer">

//         <div className="footer-container">

//           {/* LEFT SIDE */}
//           <div className="footer-left">
//             <h2 className="footer-logo">
//               NEXTHIRE<span>.AI</span>
//             </h2>

//             <p>
//               Innovation that makes the difference.
//             </p>

//             <p>
//               Shaping the next generation of Talent Acquisition.
//             </p>

//             <button className="linkedin-btn">
//               in &nbsp; LinkedIn
//             </button>
//           </div>

//           {/* MIDDLE LINKS */}
//           <div className="footer-middle">

//             <div className="footer-col">
//               <h4>About</h4>
//               <a href="#">Services</a>
//               <a href="#">Plans</a>
//               <a href="#">Blog</a>
//               <a href="#">Book a demo</a>
//               <a href="#">Login</a>
//             </div>

//             <div className="footer-col">
//               <h4>Info</h4>
//               <a href="#">Work with us</a>
//               <a href="#">Terms & Conditions</a>
//             </div>

//           </div>

//           {/* RIGHT FAQ */}
//           <div className="footer-right">

//             <h4>FAQ</h4>

//             <a href="#">How does the AI Interview work?</a>

//             <a href="#">
//               What is the implementation timeline?
//             </a>

//             <a href="#">
//               How is data security ensured?
//             </a>

//             <a href="#">
//               What kind of support is included?
//             </a>

//             <a href="#">
//               Can the system be integrated with our ATS?
//             </a>

//             <a href="#">
//               How is the ROI of the service calculated?
//             </a>

//           </div>

//         </div>

//       </footer>

//       {/* ================= CSS ================= */}

//       <style>{`

// *{
// box-sizing:border-box;
// margin:0;
// padding:0;
// font-family:'Inter',sans-serif;
// }

// .home-container{
// position:relative;
// overflow:hidden;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// color:white;
// }

// /* blobs */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(100px);
// opacity:.4;
// animation:float 12s infinite alternate ease-in-out;
// }

// .blob1{
// width:500px;
// height:500px;
// background:#ffffff;
// top:-150px;
// left:-150px;
// }

// .blob2{
// width:400px;
// height:400px;
// background:#dff5f0;
// bottom:-150px;
// right:-100px;
// }

// @keyframes float{
// from{transform:translateY(0px);}
// to{transform:translateY(60px);}
// }

// /* navbar */

// .navbar{
// display:flex;
// justify-content:space-between;
// align-items:center;
// padding:25px 80px;
// }

// .logo{
// font-size:35px;
// font-weight:bold;
// }

// .navLinks{
// display:flex;
// align-items:center;
// gap:30px;
// }

// .navLinks a{
// text-decoration:none;
// color:white;
// font-size:22px;
// }

// .loginBtn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:8px 20px;
// border-radius:20px;
// cursor:pointer;
// }

// /* hero */

// .hero{
// padding:120px 80px;
// }

// .hero h1{
// font-size:56px;
// line-height:1.2;
// margin-bottom:25px;
// }

// .hero p{
// font-size:17px;
// opacity:.9;
// margin-bottom:30px;
// }

// .hero-buttons{
// display:flex;
// gap:20px;
// }

// .primary-btn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:14px 28px;
// border-radius:30px;
// font-weight:600;
// cursor:pointer;
// }

// .secondary-btn{
// background:transparent;
// border:2px solid white;
// color:white;
// padding:14px 28px;
// border-radius:30px;
// cursor:pointer;
// }

// /* ================= FOOTER ================= */

// .footer{
// margin-top:120px;
// padding:80px 80px;
// }

// .footer-container{
// display:flex;
// justify-content:space-between;
// gap:60px;
// flex-wrap:wrap;
// }

// /* left */

// .footer-logo{
// font-size:32px;
// margin-bottom:20px;
// }

// .footer-left p{
// margin-bottom:15px;
// opacity:.9;
// }

// .linkedin-btn{
// margin-top:25px;
// background:#1476a8;
// color:white;
// border:none;
// padding:14px 28px;
// border-radius:40px;
// font-size:18px;
// cursor:pointer;
// }

// /* middle */

// .footer-middle{
// display:flex;
// gap:80px;
// }

// .footer-col{
// display:flex;
// flex-direction:column;
// gap:15px;
// }

// .footer-col h4{
// margin-bottom:10px;
// }

// .footer-col a{
// text-decoration:none;
// color:white;
// opacity:.9;
// }

// .footer-col a:hover{
// opacity:1;
// }

// /* right */

// .footer-right{
// display:flex;
// flex-direction:column;
// gap:18px;
// max-width:320px;
// }

// .footer-right h4{
// margin-bottom:10px;
// }

// .footer-right a{
// text-decoration:none;
// color:white;
// opacity:.9;
// }

// .footer-right a:hover{
// opacity:1;
// }

// /* responsive */

// @media(max-width:900px){

// .navbar{
// flex-direction:column;
// gap:15px;
// }

// .hero{
// padding:80px 30px;
// }

// .hero h1{
// font-size:36px;
// }

// .footer-container{
// flex-direction:column;
// gap:50px;
// }

// .footer-middle{
// gap:40px;
// }

// }

// `}</style>
//     </div>
//   );
// }

// export default Home;





// import React from "react";

// function Home() {
//   return (
//     <div className="home-container">

//       {/* Background blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Navbar */}
//       <nav className="navbar">

//         <div className="logo">
//           NEXTHIRE<span>.AI</span>
//         </div>

//         <div className="navLinks">

//           <a href="#">Services</a>
//           <a href="#">Plans</a>
//           <a href="#">Blog</a>
//           <a href="#">Contact</a>
//           <a href="#">AboutUs</a>

//           <button className="loginBtn">
//             Login
//           </button>

//         </div>

//       </nav>

//       {/* Hero Section */}

//       <section className="hero">

//         <div className="hero-left">

//           <h1>
//             Enhance Recruitment <br />
//             and Talent Assessment <br />
//             with AI
//           </h1>

//           <p>
//             NextHire AI accelerates hiring through intelligent sourcing,
//             screening, and behavioral assessment using the STAR interview
//             method. A seamless blend of Human & Artificial Intelligence.
//           </p>

//           <div className="hero-buttons">

//             <button className="primary-btn">
//               Get Started
//             </button>

//             <button className="secondary-btn">
//               Learn More
//             </button>

//           </div>

//         </div>

//       </section>


//       {/* ================= FOOTER ================= */}

//       <footer className="footer">

//         <div className="footer-container">


//           {/* LEFT */}

//           <div className="footer-left">

//             <h2 className="footer-logo">
//               NEXTHIRE<span>.AI</span>
//             </h2>

//             <p>
//               Innovation that makes the difference.
//             </p>

//             <p>
//               Shaping the next generation of Talent Acquisition.
//             </p>

//             <button className="linkedin-btn">
//               in &nbsp; LinkedIn
//             </button>

//           </div>


//           {/* CENTER */}

//           <div className="footer-middle">

//             <div className="footer-col">

//               <h4>About</h4>

//               <a href="#">Services</a>
//               <a href="#">Plans</a>
//               <a href="#">Blog</a>
//               <a href="#">Book a demo</a>
//               <a href="/login">Login</a>

//             </div>


//             <div className="footer-col">

//               <h4>Info</h4>

//               <a href="#">Work with us</a>
//               <a href="#">Terms & Conditions</a>

//             </div>

//           </div>


//           {/* RIGHT */}

//           <div className="footer-right">

//             <h4>FAQ</h4>

//             <a href="#">
//               How does the AI Interview work?
//             </a>

//             <a href="#">
//               What is the implementation timeline?
//             </a>

//             <a href="#">
//               How is data security ensured?
//             </a>

//             <a href="#">
//               What kind of support is included?
//             </a>

//             <a href="#">
//               Can the system be integrated with our ATS?
//             </a>

//             <a href="#">
//               How is the ROI of the service calculated?
//             </a>

//           </div>

//         </div>

//       </footer>


//       {/* ================= CSS ================= */}

//       <style>{`

// *{
// box-sizing:border-box;
// margin:0;
// padding:0;
// font-family:'Inter',sans-serif;
// }


// /* PAGE BACKGROUND */

// .home-container{
// position:relative;
// overflow:hidden;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// color:white;
// }


// /* FLOATING BLOBS */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(100px);
// opacity:.4;
// animation:float 14s infinite alternate ease-in-out;
// }

// .blob1{
// width:520px;
// height:520px;
// background:#ffffff;
// top:-150px;
// left:-150px;
// }

// .blob2{
// width:420px;
// height:420px;
// background:#dff5f0;
// bottom:-150px;
// right:-100px;
// }

// @keyframes float{
// from{transform:translateY(0px);}
// to{transform:translateY(80px);}
// }


// /* NAVBAR */

// .navbar{
// display:flex;
// justify-content:space-between;
// align-items:center;
// padding:25px 80px;
// animation:fadeDown 1s ease;
// }

// @keyframes fadeDown{
// from{opacity:0;transform:translateY(-40px);}
// to{opacity:1;transform:translateY(0);}
// }

// .logo{
// font-size:35px;
// font-weight:bold;
// letter-spacing:1px;
// }

// .logo span{
// opacity:.9;
// }


// .navLinks{
// display:flex;
// gap:30px;
// align-items:center;
// }


// .navLinks a{
// text-decoration:none;
// color:white;
// font-size:22px;
// position:relative;
// transition:.4s;
// }


// /* NAV HOVER UNDERLINE */

// .navLinks a::after{
// content:"";
// position:absolute;
// width:0%;
// height:2px;
// left:0;
// bottom:-5px;
// background:white;
// transition:.4s;
// }

// .navLinks a:hover::after{
// width:100%;
// }


// .loginBtn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:10px 24px;
// border-radius:30px;
// cursor:pointer;
// transition:.4s;
// }

// .loginBtn:hover{
// transform:scale(1.07);
// box-shadow:0 0 18px rgba(255,255,255,.7);
// }



// /* HERO */

// .hero{
// padding:120px 80px;
// animation:fadeUp 1.2s ease;
// }

// @keyframes fadeUp{
// from{opacity:0;transform:translateY(60px);}
// to{opacity:1;transform:translateY(0);}
// }

// .hero h1{
// font-size:56px;
// line-height:1.2;
// margin-bottom:25px;
// }

// .hero p{
// font-size:17px;
// opacity:.9;
// margin-bottom:30px;
// line-height:1.7;
// }


// .hero-buttons{
// display:flex;
// gap:20px;
// }


// .primary-btn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:14px 28px;
// border-radius:30px;
// font-weight:600;
// cursor:pointer;
// transition:.4s;
// }

// .primary-btn:hover{
// transform:scale(1.08);
// box-shadow:0 0 25px rgba(255,255,255,.8);
// }


// .secondary-btn{
// background:transparent;
// border:2px solid white;
// color:white;
// padding:14px 28px;
// border-radius:30px;
// cursor:pointer;
// transition:.4s;
// }

// .secondary-btn:hover{
// background:white;
// color:#5f7c8a;
// }


// /* FOOTER */

// .footer{
// margin-top:120px;
// padding:80px;
// border-top:1px solid rgba(255,255,255,.2);
// }


// .footer-container{
// display:flex;
// justify-content:space-between;
// gap:60px;
// flex-wrap:wrap;
// }


// /* LEFT */

// .footer-logo{
// font-size:32px;
// margin-bottom:20px;
// }


// .footer-left p{
// margin-bottom:15px;
// opacity:.9;
// }


// .linkedin-btn{
// margin-top:25px;
// background:#1476a8;
// color:white;
// border:none;
// padding:14px 30px;
// border-radius:40px;
// font-size:18px;
// cursor:pointer;
// transition:.4s;
// }

// .linkedin-btn:hover{
// transform:scale(1.08);
// box-shadow:0 0 25px rgba(20,118,168,.7);
// }


// /* CENTER */

// .footer-middle{
// display:flex;
// gap:80px;
// }


// .footer-col{
// display:flex;
// flex-direction:column;
// gap:15px;
// }


// .footer-col a{
// text-decoration:none;
// color:white;
// opacity:.9;
// transition:.3s;
// position:relative;
// }


// /* FOOTER LINK HOVER */

// .footer-col a::after{
// content:"";
// position:absolute;
// width:0%;
// height:2px;
// left:0;
// bottom:-3px;
// background:white;
// transition:.4s;
// }

// .footer-col a:hover::after{
// width:100%;
// }


// .footer-col a:hover{
// opacity:1;
// }


// /* FAQ */

// .footer-right{
// display:flex;
// flex-direction:column;
// gap:18px;
// max-width:320px;
// }


// .footer-right a{
// text-decoration:none;
// color:white;
// opacity:.9;
// transition:.35s;
// }


// .footer-right a:hover{
// transform:translateX(6px);
// opacity:1;
// }



// /* RESPONSIVE */

// @media(max-width:900px){

// .navbar{
// flex-direction:column;
// gap:15px;
// }

// .hero{
// padding:80px 30px;
// }

// .hero h1{
// font-size:36px;
// }

// .footer-container{
// flex-direction:column;
// gap:50px;
// }

// .footer-middle{
// gap:40px;
// }

// }

//       `}</style>

//     </div>
//   );
// }

// export default Home;











// import React from "react";
// import { useNavigate } from "react-router-dom";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <div className="home-container">

//       {/* Background blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Navbar */}
//       <nav className="navbar">

//         <div className="logo">
//           NEXTHIRE<span>.AI</span>
//         </div>

//         <div className="navLinks">

//           <a onClick={() => navigate("/services")}>Services</a>

//           <a onClick={() => navigate("/plans")}>Plans</a>

//           <a onClick={() => navigate("/blog")}>Blog</a>

//           <a onClick={() => navigate("/contact")}>Contact</a>

//           <a onClick={() => navigate("/about")}>AboutUs</a>

//           <button
//             className="loginBtn"
//             onClick={() => navigate("/login")}
//           >
//             Login
//           </button>

//         </div>

//       </nav>


//       {/* Hero Section */}

//       <section className="hero">

//         <div className="hero-left">

//           <h1>
//             Enhance Recruitment <br />
//             and Talent Assessment <br />
//             with AI
//           </h1>

//           <p>
//             NextHire AI accelerates hiring through intelligent sourcing,
//             screening, and behavioral assessment using the STAR interview
//             method. A seamless blend of Human & Artificial Intelligence.
//           </p>

//           <div className="hero-buttons">

//             <button
//               className="primary-btn"
//               onClick={() => navigate("/register")}
//             >
//               Get Started
//             </button>

//             <button
//               className="secondary-btn"
//               onClick={() => navigate("/about")}
//             >
//               Learn More
//             </button>

//           </div>

//         </div>

//       </section>


//       {/* ================= FOOTER ================= */}

//       <footer className="footer">

//         <div className="footer-container">

//           {/* LEFT */}

//           <div className="footer-left">

//             <h2 className="footer-logo">
//               NEXTHIRE<span>.AI</span>
//             </h2>

//             <p>
//               Innovation that makes the difference.
//             </p>

//             <p>
//               Shaping the next generation of Talent Acquisition.
//             </p>

//             <button
//               className="linkedin-btn"
//               onClick={() =>
//                 window.open(
//                   "https://www.linkedin.com",
//                   "_blank"
//                 )
//               }
//             >
//               in &nbsp; LinkedIn
//             </button>

//           </div>


//           {/* CENTER */}

//           <div className="footer-middle">

//             <div className="footer-col">

//               <h4>About</h4>

//               <a onClick={() => navigate("/services")}>Services</a>

//               <a onClick={() => navigate("/plans")}>Plans</a>

//               <a onClick={() => navigate("/blog")}>Blog</a>

//               <a onClick={() => navigate("/demo")}>Book a demo</a>

//               <a onClick={() => navigate("/login")}>Login</a>

//             </div>


//             <div className="footer-col">

//               <h4>Info</h4>

//               <a onClick={() => navigate("/careers")}>
//                 Work with us
//               </a>

//               <a onClick={() => navigate("/terms")}>
//                 Terms & Conditions
//               </a>

//             </div>

//           </div>


//           {/* RIGHT */}

//           <div className="footer-right">

//             <h4>FAQ</h4>

//             <a onClick={() => navigate("/faq")}>
//               How does the AI Interview work?
//             </a>

//             <a onClick={() => navigate("/faq")}>
//               What is the implementation timeline?
//             </a>

//             <a onClick={() => navigate("/faq")}>
//               How is data security ensured?
//             </a>

//             <a onClick={() => navigate("/faq")}>
//               What kind of support is included?
//             </a>

//             <a onClick={() => navigate("/faq")}>
//               Can the system be integrated with our ATS?
//             </a>

//             <a onClick={() => navigate("/faq")}>
//               How is the ROI of the service calculated?
//             </a>

//           </div>

//         </div>

//       </footer>


//       {/* ================= CSS ================= */}

//       <style>{`

// *{
// box-sizing:border-box;
// margin:0;
// padding:0;
// font-family:'Inter',sans-serif;
// cursor:pointer;
// }


// /* PAGE BACKGROUND */

// .home-container{
// position:relative;
// overflow:hidden;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// color:white;
// }


// /* FLOATING BLOBS */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(100px);
// opacity:.4;
// animation:float 14s infinite alternate ease-in-out;
// }

// .blob1{
// width:520px;
// height:520px;
// background:#ffffff;
// top:-150px;
// left:-150px;
// }

// .blob2{
// width:420px;
// height:420px;
// background:#dff5f0;
// bottom:-150px;
// right:-100px;
// }

// @keyframes float{
// from{transform:translateY(0px);}
// to{transform:translateY(80px);}
// }


// /* NAVBAR */

// .navbar{
// display:flex;
// justify-content:space-between;
// align-items:center;
// padding:25px 80px;
// animation:fadeDown 1s ease;
// }

// @keyframes fadeDown{
// from{opacity:0;transform:translateY(-40px);}
// to{opacity:1;transform:translateY(0);}
// }

// .logo{
// font-size:35px;
// font-weight:bold;
// letter-spacing:1px;
// }

// .logo span{
// opacity:.9;
// }


// .navLinks{
// display:flex;
// gap:30px;
// align-items:center;
// }

// .navLinks a{
// text-decoration:none;
// color:white;
// font-size:22px;
// position:relative;
// transition:.4s;
// }


// /* NAV HOVER UNDERLINE */

// .navLinks a::after{
// content:"";
// position:absolute;
// width:0%;
// height:2px;
// left:0;
// bottom:-5px;
// background:white;
// transition:.4s;
// }

// .navLinks a:hover::after{
// width:100%;
// }


// .loginBtn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:10px 24px;
// border-radius:30px;
// transition:.4s;
// }

// .loginBtn:hover{
// transform:scale(1.07);
// box-shadow:0 0 18px rgba(255,255,255,.7);
// }


// /* HERO */

// .hero{
// padding:120px 80px;
// animation:fadeUp 1.2s ease;
// }

// @keyframes fadeUp{
// from{opacity:0;transform:translateY(60px);}
// to{opacity:1;transform:translateY(0);}
// }

// .hero h1{
// font-size:56px;
// line-height:1.2;
// margin-bottom:25px;
// }

// .hero p{
// font-size:17px;
// opacity:.9;
// margin-bottom:30px;
// line-height:1.7;
// }


// .hero-buttons{
// display:flex;
// gap:20px;
// }


// .primary-btn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:14px 28px;
// border-radius:30px;
// font-weight:600;
// transition:.4s;
// }

// .primary-btn:hover{
// transform:scale(1.08);
// box-shadow:0 0 25px rgba(255,255,255,.8);
// }


// .secondary-btn{
// background:transparent;
// border:2px solid white;
// color:white;
// padding:14px 28px;
// border-radius:30px;
// transition:.4s;
// }

// .secondary-btn:hover{
// background:white;
// color:#5f7c8a;
// }


// /* FOOTER */

// .footer{
// margin-top:120px;
// padding:80px;
// border-top:1px solid rgba(255,255,255,.2);
// }


// .footer-container{
// display:flex;
// justify-content:space-between;
// gap:60px;
// flex-wrap:wrap;
// }


// /* LEFT */

// .footer-logo{
// font-size:32px;
// margin-bottom:20px;
// }


// .footer-left p{
// margin-bottom:15px;
// opacity:.9;
// }


// .linkedin-btn{
// margin-top:25px;
// background:#1476a8;
// color:white;
// border:none;
// padding:14px 30px;
// border-radius:40px;
// font-size:18px;
// transition:.4s;
// }

// .linkedin-btn:hover{
// transform:scale(1.08);
// box-shadow:0 0 25px rgba(20,118,168,.7);
// }


// /* CENTER */

// .footer-middle{
// display:flex;
// gap:80px;
// }


// .footer-col{
// display:flex;
// flex-direction:column;
// gap:15px;
// }


// .footer-col a{
// text-decoration:none;
// color:white;
// opacity:.9;
// transition:.3s;
// position:relative;
// }


// .footer-col a::after{
// content:"";
// position:absolute;
// width:0%;
// height:2px;
// left:0;
// bottom:-3px;
// background:white;
// transition:.4s;
// }

// .footer-col a:hover::after{
// width:100%;
// }

// .footer-col a:hover{
// opacity:1;
// }


// /* FAQ */

// .footer-right{
// display:flex;
// flex-direction:column;
// gap:18px;
// max-width:320px;
// }

// .footer-right a{
// text-decoration:none;
// color:white;
// opacity:.9;
// transition:.35s;
// }

// .footer-right a:hover{
// transform:translateX(6px);
// opacity:1;
// }


// /* RESPONSIVE */

// @media(max-width:900px){

// .navbar{
// flex-direction:column;
// gap:15px;
// }

// .hero{
// padding:80px 30px;
// }

// .hero h1{
// font-size:36px;
// }

// .footer-container{
// flex-direction:column;
// gap:50px;
// }

// .footer-middle{
// gap:40px;
// }

// }

// `}</style>

//     </div>
//   );
// }

// export default Home;



import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home-container">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* NAVBAR */}

      <nav className="navbar">

        <div className="logo">
          NEXTHIRE<span>.AI</span>
        </div>


        <div className="navLinks">

          <a onClick={() => navigate("/services")}>Services</a>

          <a onClick={() => navigate("/plans")}>Plans</a>

          <a onClick={() => navigate("/blog")}>Blog</a>

          <a onClick={() => navigate("/contact")}>Contact</a>

          <a onClick={() => navigate("/about")}>AboutUs</a>

          <button
            className="loginBtn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </nav>


      {/* HERO */}

      <section className="hero">

        <div className="hero-left">

          <h1>
            Enhance Recruitment <br />
            and Talent Assessment <br />
            with AI
          </h1>


          <p>
            NextHire AI accelerates hiring through intelligent sourcing,
            screening, and behavioral assessment using the STAR interview
            method.
          </p>


          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>


            <button
              className="secondary-btn"
              onClick={() => navigate("/learnmore")}
            >
              Learn More
            </button>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-left">

            <h2 className="footer-logo">
              NEXTHIRE<span>.AI</span>
            </h2>

            <p>
              Innovation that makes the difference.
            </p>

            <p>
              Shaping the next generation of Talent Acquisition.
            </p>

          </div>

        </div>

      </footer>


      {/* CSS */}

      <style>{`

*{
box-sizing:border-box;
margin:0;
padding:0;
font-family:'Inter',sans-serif;
}


.home-container{
position:relative;
overflow:hidden;
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
color:white;
min-height:100vh;
}


.blob{
position:absolute;
border-radius:50%;
filter:blur(100px);
opacity:.4;
animation:float 14s infinite alternate ease-in-out;
}

.blob1{
width:520px;
height:520px;
background:#ffffff;
top:-150px;
left:-150px;
}

.blob2{
width:420px;
height:420px;
background:#dff5f0;
bottom:-150px;
right:-100px;
}

@keyframes float{
from{transform:translateY(0px);}
to{transform:translateY(80px);}
}


.navbar{
display:flex;
justify-content:space-between;
align-items:center;
padding:25px 80px;
}

.logo{
font-size:35px;
font-weight:bold;
}


.navLinks{
display:flex;
gap:30px;
align-items:center;
}

.navLinks a{
color:white;
font-size:22px;
cursor:pointer;
}


.loginBtn{
background:white;
color:#5f7c8a;
border:none;
padding:10px 24px;
border-radius:30px;
}


.hero{
padding:120px 80px;
}

.hero h1{
font-size:56px;
margin-bottom:25px;
}


.hero-buttons{
display:flex;
gap:20px;
}


.primary-btn{
background:white;
color:#5f7c8a;
border:none;
padding:14px 28px;
border-radius:30px;
}


.secondary-btn{
background:transparent;
border:2px solid white;
color:white;
padding:14px 28px;
border-radius:30px;
}


.footer{
margin-top:120px;
padding:80px;
border-top:1px solid rgba(255,255,255,.2);
}

`}</style>

    </div>

  );

}

export default Home;