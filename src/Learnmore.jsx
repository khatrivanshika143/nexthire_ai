// import React, { useEffect, useRef } from "react";

// const Learnmore = () => {

//   const sectionsRef = useRef([]);

//   useEffect(() => {

//     const observer = new IntersectionObserver(

//       (entries) => {

//         entries.forEach((entry) => {

//           if(entry.isIntersecting){

//             entry.target.classList.add("show");

//           }

//         });

//       },

//       {threshold:0.2}

//     );

//     sectionsRef.current.forEach(sec => {

//       if(sec) observer.observe(sec);

//     });

//     return () => observer.disconnect();

//   },[]);


//   return(

// <div className="about-container">

// <div className="blob blob1"></div>
// <div className="blob blob2"></div>


// <section
// className="hero-section hidden"
// ref={(el)=>sectionsRef.current[0]=el}
// >

// <h1>NextHire AI</h1>

// <p>
// Smarter Hiring. Intelligent Interviews. Better Talent Decisions.
// </p>

// </section>


// <section
// className="content-card hidden"
// ref={(el)=>sectionsRef.current[1]=el}
// >

// <h2>What is NextHire AI?</h2>

// <p>
// NextHire AI is an AI-powered hiring platform that helps companies
// and candidates connect intelligently.
// </p>

// </section>


// <style>{`

// .about-container{
// min-height:100vh;
// padding:100px 80px;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// color:white;
// position:relative;
// overflow:hidden;
// }


// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(120px);
// opacity:.4;
// }


// .blob1{
// width:500px;
// height:500px;
// background:white;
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


// .hero-section{
// text-align:center;
// margin-bottom:80px;
// }


// .content-card{
// background:rgba(255,255,255,.15);
// padding:50px;
// border-radius:25px;
// }


// .hidden{
// opacity:0;
// transform:translateY(60px);
// transition:.8s;
// }


// .show{
// opacity:1;
// transform:translateY(0);
// }

// `}</style>

// </div>

// );

// };

// export default Learnmore;














import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const Learnmore = () => {

  const navigate = useNavigate();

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


      {/* BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* HERO SECTION */}

      <section
        className="hero-section hidden"
        ref={(el) => (sectionsRef.current[0] = el)}
      >

        <h1
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          NextHire AI
        </h1>


        <p>
          Smarter Hiring. Intelligent Interviews. Better Talent Decisions.
        </p>


        {/* CTA BUTTONS */}

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>


          <button
            className="secondary-btn"
            onClick={() => navigate("/contact")}
          >
            Contact Us
          </button>

        </div>

      </section>


      {/* CONTENT SECTION */}

      <section
        className="content-card hidden"
        ref={(el) => (sectionsRef.current[1] = el)}
      >

        <h2>What is NextHire AI?</h2>

        <p>

          NextHire AI is an AI-powered hiring platform that helps companies
          and candidates connect intelligently through resume screening,
          interview automation, and behavioral skill analysis.

        </p>

        <p>

          It improves recruitment speed, removes bias, and enables smarter
          talent decisions using intelligent automation.

        </p>

      </section>


      {/* BACK BUTTON */}

      <div className="back-section hidden"
        ref={(el) => (sectionsRef.current[2] = el)}
      >

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Home
        </button>

      </div>


      {/* CSS */}

      <style>{`

.about-container{

min-height:100vh;

padding:100px 80px;

background:linear-gradient(135deg,#5f7c8a,#7f9f8b);

color:white;

position:relative;

overflow:hidden;

}


/* BLOBS */

.blob{

position:absolute;

border-radius:50%;

filter:blur(120px);

opacity:.4;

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

right:-100px;

}


@keyframes float{

from{transform:translateY(0)}

to{transform:translateY(60px)}

}


/* HERO */

.hero-section{

text-align:center;

margin-bottom:80px;

}


.hero-section h1{

font-size:50px;

margin-bottom:20px;

}


.hero-section p{

font-size:20px;

opacity:.9;

margin-bottom:30px;

}


/* BUTTONS */

.hero-buttons{

display:flex;

gap:20px;

justify-content:center;

}


.primary-btn{

background:white;

color:#5f7c8a;

border:none;

padding:14px 28px;

border-radius:30px;

font-weight:600;

cursor:pointer;

}


.primary-btn:hover{

transform:scale(1.05);

}


.secondary-btn{

background:transparent;

border:2px solid white;

color:white;

padding:14px 28px;

border-radius:30px;

cursor:pointer;

}


.secondary-btn:hover{

background:white;

color:#5f7c8a;

}


/* CONTENT CARD */

.content-card{

background:rgba(255,255,255,.15);

backdrop-filter:blur(15px);

padding:50px;

border-radius:25px;

margin-bottom:50px;

box-shadow:0 20px 50px rgba(0,0,0,.25);

}


/* BACK BUTTON */

.back-section{

text-align:center;

}


.back-btn{

background:white;

color:#5f7c8a;

border:none;

padding:12px 26px;

border-radius:30px;

cursor:pointer;

}


/* SCROLL ANIMATION */

.hidden{

opacity:0;

transform:translateY(60px);

transition:.8s;

}


.show{

opacity:1;

transform:translateY(0);

}


/* RESPONSIVE */

@media(max-width:900px){

.about-container{

padding:60px 20px;

}

.hero-buttons{

flex-direction:column;

}

}

`}</style>

    </div>

  );

};

export default Learnmore;