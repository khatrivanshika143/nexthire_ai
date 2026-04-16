// import React, { useEffect, useRef } from "react";

// const BlogPage = () => {

//    const blogPosts = [
//   {
//     id: 1,
//     title: "AI and HR: From Efficiency to Decision Quality",
//     image:
//       "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 2,
//     title: "The 10 Fastest-Growing Soft Skills in 2026",
//     image:
//       "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 3,
//     title: "Emotional Stability, Emotional Intelligence & Leadership",
//     image:
//       "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 4,
//     title: "AI + HR: Transforming Recruiting and Why Now Is the Time",
//     image:
//       "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 5,
//     title: "Data-Driven Talent Management with Artificial Intelligence",
//     image:
//       "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 6,
//     title: "How Predictive Analytics Improves Hiring Accuracy",
//     image:
//       "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 8,
//     title: "Future of Remote Hiring: Smart Digital Interviews",
//     image:
//       "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=80",
//   },
//   {
//     id: 9,
//     title: "Workforce Planning in the Age of Automation",
//     image:
//       "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
//   },
  
// ];
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("show");
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     cardsRef.current.forEach((card) => {
//       if (card) observer.observe(card);
//     });

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className="blog-container">

//       {/* Animated Background */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* Hero Section */}
//       <div className="blog-header">
//         <h1>Enhance HR Selection & Evaluation with AI</h1>
//         <p>
//           Discover how artificial intelligence is transforming recruitment,
//           improving decision quality, and unlocking the full potential of
//           human capital through data-driven talent strategies.
//         </p>
//       </div>

//       {/* Blog Grid */}
//       <div className="blog-grid">
//         {blogPosts.map((post, index) => (
//           <div
//             className="blog-card hidden"
//             key={post.id}
//             ref={(el) => (cardsRef.current[index] = el)}
//           >
//             <div className="image-container">
//               <img src={post.image} alt={post.title} />
//               <div className="overlay"></div>
//             </div>

//             <div className="card-content">
//               <h3>{post.title}</h3>
//               <button className="read-btn">Read More</button>
//             </div>
//           </div>
//         ))}
//       </div>

//       <style>{`

//         * { box-sizing: border-box; }
//         body { margin: 0; font-family: 'Inter', sans-serif; }

//         .blog-container {
//           position: relative;
//           min-height: 100vh;
//           padding: 100px 80px;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           overflow: hidden;
//           color: white;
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
//           from { transform: translateY(0); }
//           to { transform: translateY(60px); }
//         }

//         /* Hero */
//         .blog-header {
//           text-align: center;
//           margin-bottom: 80px;
//           animation: fadeDown 1.2s ease;
//         }

//         @keyframes fadeDown {
//           from { opacity: 0; transform: translateY(-40px); }
//           to { opacity: 1; transform: translateY(0); }
//         }

//         .blog-header h1 {
//           font-size: 46px;
//           margin-bottom: 25px;
//         }

//         .blog-header p {
//           max-width: 750px;
//           margin: auto;
//           font-size: 18px;
//           line-height: 1.7;
//           opacity: 0.9;
//         }

//         /* Grid */
//         .blog-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
//           gap: 40px;
//         }

//         /* Card */
//         .blog-card {
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(15px);
//           border-radius: 25px;
//           overflow: hidden;
//           box-shadow: 0 10px 40px rgba(0,0,0,0.25);
//           transition: 0.4s;
//           cursor: pointer;
//         }

//         .blog-card:hover {
//           transform: translateY(-15px);
//           box-shadow: 0 20px 60px rgba(0,0,0,0.35);
//         }

//         .image-container {
//           height: 220px;
//           position: relative;
//           overflow: hidden;
//         }

//         .image-container img {
//           width: 100%;
//           height: 100%;
//           object-fit: cover;
//           transition: transform 0.6s ease;
//         }

//         .blog-card:hover img {
//           transform: scale(1.1);
//         }

//         .overlay {
//           position: absolute;
//           inset: 0;
//           background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
//         }

//         .card-content {
//           padding: 25px;
//         }

//         .card-content h3 {
//           font-size: 20px;
//           margin-bottom: 20px;
//           line-height: 1.5;
//         }

//         .read-btn {
//           background: white;
//           color: #5f7c8a;
//           border: none;
//           padding: 10px 25px;
//           border-radius: 25px;
//           cursor: pointer;
//           transition: 0.3s;
//         }

//         .read-btn:hover {
//           transform: scale(1.05);
//           box-shadow: 0 0 20px rgba(255,255,255,0.7);
//         }

//         /* Scroll Animation */
//         .hidden {
//           opacity: 0;
//           transform: translateY(60px);
//           transition: all 0.8s ease;
//         }

//         .show {
//           opacity: 1;
//           transform: translateY(0);
//         }

//         /* Responsive */
//         @media(max-width: 900px){
//           .blog-container {
//             padding: 60px 20px;
//           }

//           .blog-header h1 {
//             font-size: 32px;
//           }

//           .blog-header p {
//             font-size: 16px;
//           }
//         }

//       `}</style>
//     </div>
//   );
// };

// export default BlogPage;









import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const BlogPage = () => {

  const navigate = useNavigate();

  const blogPosts = [
    {
      id: 1,
      title: "AI and HR: From Efficiency to Decision Quality",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 2,
      title: "The 10 Fastest-Growing Soft Skills in 2026",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 3,
      title: "Emotional Stability, Emotional Intelligence & Leadership",
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 4,
      title: "AI + HR: Transforming Recruiting and Why Now Is the Time",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 5,
      title: "Data-Driven Talent Management with Artificial Intelligence",
      image:
        "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 6,
      title: "How Predictive Analytics Improves Hiring Accuracy",
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 8,
      title: "Future of Remote Hiring: Smart Digital Interviews",
      image:
        "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=1200&q=80",
    },
    {
      id: 9,
      title: "Workforce Planning in the Age of Automation",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const cardsRef = useRef([]);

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

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();

  }, []);


  return (

    <div className="blog-container">

      {/* BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* HERO */}

      <div className="blog-header">

        <h1>
          Enhance HR Selection & Evaluation with AI
        </h1>

        <p>
          Discover how artificial intelligence is transforming recruitment,
          improving decision quality, and unlocking the full potential of
          human capital through data-driven talent strategies.
        </p>

      </div>


      {/* BLOG GRID */}

      <div className="blog-grid">

        {blogPosts.map((post, index) => (

          <div
            className="blog-card hidden"
            key={post.id}
            ref={(el) =>
              (cardsRef.current[index] = el)
            }
          >

            <div className="image-container">

              <img
                src={post.image}
                alt={post.title}
              />

              <div className="overlay"></div>

            </div>


            <div className="card-content">

              <h3>{post.title}</h3>

              <button
                className="read-btn"
                onClick={() =>
                  navigate(`/blog/${post.id}`)
                }
              >

                Read More

              </button>

            </div>

          </div>

        ))}

      </div>


      {/* CSS */}

      <style>{`

*{
box-sizing:border-box;
}

body{
margin:0;
font-family:'Inter',sans-serif;
}

.blog-container{
position:relative;
min-height:100vh;
padding:100px 80px;
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
overflow:hidden;
color:white;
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
from{transform:translateY(0);}
to{transform:translateY(60px);}
}

/* HERO */

.blog-header{
text-align:center;
margin-bottom:80px;
animation:fadeDown 1.2s ease;
}

@keyframes fadeDown{
from{opacity:0;transform:translateY(-40px);}
to{opacity:1;transform:translateY(0);}
}

.blog-header h1{
font-size:46px;
margin-bottom:25px;
}

.blog-header p{
max-width:750px;
margin:auto;
font-size:18px;
line-height:1.7;
opacity:.9;
}

/* GRID */

.blog-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(320px,1fr));
gap:40px;
}

/* CARD */

.blog-card{
background:rgba(255,255,255,.15);
backdrop-filter:blur(15px);
border-radius:25px;
overflow:hidden;
box-shadow:0 10px 40px rgba(0,0,0,.25);
transition:.4s;
cursor:pointer;
}

.blog-card:hover{
transform:translateY(-15px);
box-shadow:0 20px 60px rgba(0,0,0,.35);
}

.image-container{
height:220px;
position:relative;
overflow:hidden;
}

.image-container img{
width:100%;
height:100%;
object-fit:cover;
transition:transform .6s ease;
}

.blog-card:hover img{
transform:scale(1.1);
}

.overlay{
position:absolute;
inset:0;
background:linear-gradient(to top,rgba(0,0,0,.6),transparent);
}

.card-content{
padding:25px;
}

.card-content h3{
font-size:20px;
margin-bottom:20px;
line-height:1.5;
}

.read-btn{
background:white;
color:#5f7c8a;
border:none;
padding:10px 25px;
border-radius:25px;
cursor:pointer;
transition:.3s;
}

.read-btn:hover{
transform:scale(1.05);
box-shadow:0 0 20px rgba(255,255,255,.7);
}

/* SCROLL ANIMATION */

.hidden{
opacity:0;
transform:translateY(60px);
transition:all .8s ease;
}

.show{
opacity:1;
transform:translateY(0);
}

/* RESPONSIVE */

@media(max-width:900px){

.blog-container{
padding:60px 20px;
}

.blog-header h1{
font-size:32px;
}

.blog-header p{
font-size:16px;
}

}

`}</style>

    </div>

  );
};

export default BlogPage;

