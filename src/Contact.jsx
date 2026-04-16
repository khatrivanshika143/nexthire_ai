// import React, { useState, useEffect } from "react";

// const Contact = () => {
//   const [show, setShow] = useState(false);

//   useEffect(() => {
//     setTimeout(() => setShow(true), 200);
//   }, []);

//   return (
//     <div className="page-wrapper">

//       {/* Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       <section className={`contact-section ${show ? "show" : ""}`}>
//         <div className="contact-container">

         
//           <h1>CONTACT US</h1>
//           <p className="subtitle">
//             Fill out the form and we will reach you out soon.
//           </p>

//           <form className="contact-form">

//             <div className="input-group">
//               <input type="text" required />
//               <label>Full Name *</label>
//             </div>

//             <div className="row">
//               <div className="input-group">
//                 <input type="tel" />
//                 <label>Phone</label>
//               </div>

//               <div className="input-group">
//                 <input type="email" required />
//                 <label>E-mail *</label>
//               </div>
//             </div>

//             <div className="row">
//               <div className="input-group">
//                 <input type="text" required />
//                 <label>Company *</label>
//               </div>

//               <div className="input-group">
//                 <input type="text" />
//                 <label>Job Title</label>
//               </div>
//             </div>

//             <div className="input-group">
//               <textarea rows="4"></textarea>
//               <label>
//                 Tell us more about your company and how NextHire AI can help
//               </label>
//             </div>

//             <button type="submit" className="submit-btn">
//               Send Message
//             </button>
//           </form>
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="footer">
//         <div className="footer-container">
//           <div className="footer-left">
//             <h2 className="logo">NEXTHIRE<span>.AI</span></h2>
//             <p>Innovation that makes the difference.</p>
//             <p>Shaping the next generation of Talent Acquisition.</p>
//           </div>

//           <div className="footer-column">
//             <h3>About</h3>
//             <a href="#">Services</a>
//             <a href="#">Plans</a>
//             <a href="#">Blog</a>
//             <a href="#">Contacts</a>
//             <a href="#">Login</a>
//           </div>

//           <div className="footer-column">
//             <h3>Info</h3>
//             <a href="#">Work with us</a>
//             <a href="#">Terms & Conditions</a>
//           </div>

//           <div className="footer-column">
//             <h3>FAQ</h3>
//             <a href="#">AI Interview Process</a>
//             <a href="#">Implementation Timeline</a>
//             <a href="#">Data Security</a>
//             <a href="#">ATS Integration</a>
//           </div>
//         </div>

//         <div className="footer-bottom">
//           <p>© 2026 NextHire AI – All Rights Reserved</p>
//           <div className="footer-links">
//             <a href="#">Privacy Policy</a>
//             <a href="#">Cookie Policy</a>
//           </div>
//         </div>
//       </footer>

//       <style>{`

//         body {
//           margin: 0;
//           font-family: 'Inter', sans-serif;
//         }

//         .page-wrapper {
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           min-height: 100vh;
//           position: relative;
//           overflow-x: hidden;
//         }

//         /* Floating Blobs */
//         .blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(120px);
//           opacity: 0.3;
//           animation: float 12s infinite alternate ease-in-out;
//         }

//         .blob1 {
//           width: 500px;
//           height: 500px;
//           background: white;
//           top: -150px;
//           left: -150px;
//         }

//         .blob2 {
//           width: 400px;
//           height: 400px;
//           background: #dff5f0;
//           bottom: -150px;
//           right: -150px;
//         }

//         @keyframes float {
//           from { transform: translateY(0); }
//           to { transform: translateY(60px); }
//         }

//         /* Contact Section */
//         .contact-section {
//           padding: 100px 20px;
//           display: flex;
//           justify-content: center;
//           opacity: 0;
//           transform: translateY(50px);
//           transition: all 1s ease;
//         }

//         .contact-section.show {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         .contact-container {
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(20px);
//           max-width: 900px;
//           width: 100%;
//           padding: 60px;
//           border-radius: 20px;
//           box-shadow: 0 25px 60px rgba(0,0,0,0.3);
//           color: white;
//         }

//         h1 {
//           text-align: center;
//           margin-bottom: 10px;
//           font-size: 36px;
//         }

//         .subtitle {
//           text-align: center;
//           margin-bottom: 50px;
//           opacity: 0.9;
//         }

//         /* Floating Label Inputs */
//         .input-group {
//           position: relative;
//           margin-bottom: 30px;
//         }

//         .input-group input,
//         .input-group textarea {
//           width: 100%;
//           padding: 14px 12px;
//           border-radius: 10px;
//           border: 1px solid rgba(255,255,255,0.3);
//           background: transparent;
//           color: white;
//           outline: none;
//           font-size: 14px;
//         }

//         .input-group label {
//           position: absolute;
//           top: 14px;
//           left: 12px;
//           font-size: 14px;
//           opacity: 0.7;
//           transition: 0.3s;
//         }

//         .input-group input:focus + label,
//         .input-group input:not(:placeholder-shown) + label,
//         .input-group textarea:focus + label {
//           top: -10px;
//           font-size: 12px;
//           opacity: 1;
//         }

//         .input-group input:focus,
//         .input-group textarea:focus {
//           border-color: white;
//           box-shadow: 0 0 10px rgba(255,255,255,0.5);
//         }

//         .row {
//           display: flex;
//           gap: 20px;
//         }

//         .row .input-group {
//           flex: 1;
//         }

//         /* Button */
//         .submit-btn {
//           width: 100%;
//           padding: 14px;
//           border-radius: 30px;
//           border: none;
//           background: white;
//           color: #5f7c8a;
//           font-size: 16px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .submit-btn:hover {
//           transform: translateY(-3px);
//           box-shadow: 0 10px 25px rgba(0,0,0,0.3);
//         }

//         /* Footer */
//         .footer {
//           background: rgba(0,0,0,0.3);
//           padding: 80px 40px 40px;
//           color: white;
//           margin-top: 100px;
//         }

//         .footer-container {
//           display: flex;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           max-width: 1200px;
//           margin: auto;
//         }

//         .logo span {
//           color: #dff5f0;
//         }

//         .footer-column {
//           display: flex;
//           flex-direction: column;
//           gap: 10px;
//         }

//         .footer-column a {
//           color: white;
//           text-decoration: none;
//           font-size: 14px;
//           opacity: 0.8;
//           transition: 0.3s;
//         }

//         .footer-column a:hover {
//           opacity: 1;
//           transform: translateX(5px);
//         }

//         .footer-bottom {
//           margin-top: 50px;
//           border-top: 1px solid rgba(255,255,255,0.2);
//           padding-top: 20px;
//           display: flex;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           font-size: 13px;
//         }

//         .footer-links a {
//           margin-left: 20px;
//           color: white;
//           text-decoration: none;
//         }

//         @media(max-width: 768px){
//           .row {
//             flex-direction: column;
//           }

//           .footer-container {
//             flex-direction: column;
//             gap: 40px;
//           }

//           .footer-bottom {
//             flex-direction: column;
//             gap: 10px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// };

// export default Contact;








import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {

  const navigate = useNavigate();

  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);


  return (

    <div className="page-wrapper">

      {/* BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* CONTACT SECTION */}

      <section className={`contact-section ${show ? "show" : ""}`}>

        <div className="contact-container">

          <h1>CONTACT US</h1>

          <p className="subtitle">
            Fill out the form and we will reach you out soon.
          </p>


          <form className="contact-form">

            <div className="input-group">
              <input type="text" required placeholder=" " />
              <label>Full Name *</label>
            </div>


            <div className="row">

              <div className="input-group">
                <input type="tel" placeholder=" " />
                <label>Phone</label>
              </div>

              <div className="input-group">
                <input type="email" required placeholder=" " />
                <label>E-mail *</label>
              </div>

            </div>


            <div className="row">

              <div className="input-group">
                <input type="text" required placeholder=" " />
                <label>Company *</label>
              </div>

              <div className="input-group">
                <input type="text" placeholder=" " />
                <label>Job Title</label>
              </div>

            </div>


            <div className="input-group">
              <textarea rows="4" placeholder=" "></textarea>
              <label>
                Tell us more about your company and how NextHire AI can help
              </label>
            </div>


            <button type="submit" className="submit-btn">
              Send Message
            </button>

          </form>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-container">


          {/* LEFT */}

          <div className="footer-left">

            <h2
              className="logo"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              NEXTHIRE<span>.AI</span>
            </h2>

            <p>Innovation that makes the difference.</p>
            <p>Shaping the next generation of Talent Acquisition.</p>

          </div>


          {/* ABOUT */}

          <div className="footer-column">

            <h3>About</h3>

            <span onClick={() => navigate("/services")}>Services</span>
            <span onClick={() => navigate("/plans")}>Plans</span>
            <span onClick={() => navigate("/blog")}>Blog</span>
            <span onClick={() => navigate("/contact")}>Contacts</span>
            <span onClick={() => navigate("/login")}>Login</span>

          </div>


          {/* INFO */}

          <div className="footer-column">

            <h3>Info</h3>

            <span>Work with us</span>
            <span>Terms & Conditions</span>

          </div>


          {/* FAQ */}

          <div className="footer-column">

            <h3>FAQ</h3>

            <span>AI Interview Process</span>
            <span>Implementation Timeline</span>
            <span>Data Security</span>
            <span>ATS Integration</span>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>© 2026 NextHire AI – All Rights Reserved</p>

          <div className="footer-links">

            <span onClick={() => navigate("/privacy-policy")}>
              Privacy Policy
            </span>

            <span onClick={() => navigate("/cookie-policy")}>
              Cookie Policy
            </span>

          </div>

        </div>

      </footer>


      {/* CSS */}

      <style>{`

body{
margin:0;
font-family:'Inter',sans-serif;
}

.page-wrapper{
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
min-height:100vh;
position:relative;
overflow-x:hidden;
}

/* BLOBS */

.blob{
position:absolute;
border-radius:50%;
filter:blur(120px);
opacity:.3;
animation:float 12s infinite alternate ease-in-out;
}

.blob1{
width:500px;
height:500px;
background:white;
top:-150px;
left:-150px;
}

.blob2{
width:400px;
height:400px;
background:#dff5f0;
bottom:-150px;
right:-150px;
}

@keyframes float{
from{transform:translateY(0);}
to{transform:translateY(60px);}
}


/* CONTACT */

.contact-section{
padding:100px 20px;
display:flex;
justify-content:center;
opacity:0;
transform:translateY(50px);
transition:all 1s ease;
}

.contact-section.show{
opacity:1;
transform:translateY(0);
}

.contact-container{
background:rgba(255,255,255,.15);
backdrop-filter:blur(20px);
max-width:900px;
width:100%;
padding:60px;
border-radius:20px;
box-shadow:0 25px 60px rgba(0,0,0,.3);
color:white;
}

h1{
text-align:center;
margin-bottom:10px;
font-size:36px;
}

.subtitle{
text-align:center;
margin-bottom:50px;
opacity:.9;
}


/* INPUTS */

.input-group{
position:relative;
margin-bottom:30px;
}

.input-group input,
.input-group textarea{
width:100%;
padding:14px 12px;
border-radius:10px;
border:1px solid rgba(255,255,255,.3);
background:transparent;
color:white;
outline:none;
font-size:14px;
}

.input-group label{
position:absolute;
top:14px;
left:12px;
font-size:14px;
opacity:.7;
transition:.3s;
}

.input-group input:focus+label,
.input-group input:not(:placeholder-shown)+label,
.input-group textarea:focus+label{
top:-10px;
font-size:12px;
opacity:1;
}

.input-group input:focus,
.input-group textarea:focus{
border-color:white;
box-shadow:0 0 10px rgba(255,255,255,.5);
}

.row{
display:flex;
gap:20px;
}

.row .input-group{
flex:1;
}


/* BUTTON */

.submit-btn{
width:100%;
padding:14px;
border-radius:30px;
border:none;
background:white;
color:#5f7c8a;
font-size:16px;
font-weight:600;
cursor:pointer;
transition:.3s;
}

.submit-btn:hover{
transform:translateY(-3px);
box-shadow:0 10px 25px rgba(0,0,0,.3);
}


/* FOOTER */

.footer{
background:rgba(0,0,0,.3);
padding:80px 40px 40px;
color:white;
margin-top:100px;
}

.footer-container{
display:flex;
justify-content:space-between;
flex-wrap:wrap;
max-width:1200px;
margin:auto;
}

.logo span{
color:#dff5f0;
}

.footer-column{
display:flex;
flex-direction:column;
gap:10px;
}

.footer-column span{
cursor:pointer;
font-size:14px;
opacity:.8;
transition:.3s;
}

.footer-column span:hover{
opacity:1;
transform:translateX(5px);
}

.footer-bottom{
margin-top:50px;
border-top:1px solid rgba(255,255,255,.2);
padding-top:20px;
display:flex;
justify-content:space-between;
flex-wrap:wrap;
font-size:13px;
}

.footer-links span{
margin-left:20px;
cursor:pointer;
}


/* RESPONSIVE */

@media(max-width:768px){

.row{
flex-direction:column;
}

.footer-container{
flex-direction:column;
gap:40px;
}

.footer-bottom{
flex-direction:column;
gap:10px;
}

}

`}</style>

    </div>

  );
};

export default Contact;
