// import React from "react";

// function TotalResumes(){

// const resumes=[
// {
// id:1,
// img:"https://images.unsplash.com/photo-1586281380349-632531db7ed4"
// },
// {
// id:2,
// img:"https://images.unsplash.com/photo-1581093458791-9d15482442f6"
// },
// {
// id:3,
// img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f"
// },
// {
// id:4,
// img:"https://images.unsplash.com/photo-1586282391129-76a6df230234"
// },
// {
// id:5,
// img:"https://images.unsplash.com/photo-1565688534245-05d6b5be184a"
// },
// {
// id:6,
// img:"https://images.unsplash.com/photo-1586282023358-4f6c6f17d6d7"
// },
// {
// id:7,
// img:"https://images.unsplash.com/photo-1586282023347-d0a7c7c5b3d7"
// },
// {
// id:8,
// img:"https://images.unsplash.com/photo-1603570419887-4b3e8e94cfb7"
// }
// ];

// return(

// <div className="resume-page">

// <h1>NEXTHIRE.AI</h1>

// <h2>Total Resumes Uploaded</h2>


// {/* TOTAL CARD */}

// <div className="resume-card">

// <h3>Total Resumes Uploaded</h3>

// <p>3,420</p>

// </div>


// {/* RESUME GRID */}

// <div className="resume-grid">

// {resumes.map((resume)=>(
// <div className="resume-box" key={resume.id}>

// <img src={resume.img} alt="resume"/>

// </div>
// ))}

// </div>


// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }


// /* PAGE */

// .resume-page{

// min-height:100vh;

// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);

// padding:40px;

// color:white;

// }

// .resume-page h1{
// font-size:40px;
// margin-bottom:10px;
// }

// .resume-page h2{
// margin-bottom:30px;
// }


// /* TOTAL CARD */

// .resume-card{

// background:rgba(255,255,255,0.15);

// backdrop-filter:blur(12px);

// border-radius:15px;

// padding:30px;

// width:350px;

// box-shadow:0 10px 30px rgba(0,0,0,.25);

// margin-bottom:40px;

// transition:.3s;

// }

// .resume-card:hover{

// transform:translateY(-6px);

// box-shadow:0 15px 35px rgba(0,0,0,.35);

// }

// .resume-card h3{
// font-size:18px;
// margin-bottom:10px;
// }

// .resume-card p{
// font-size:36px;
// font-weight:600;
// }


// /* RESUME GRID */

// .resume-grid{

// display:grid;

// grid-template-columns:repeat(auto-fit,minmax(220px,1fr));

// gap:25px;

// }


// .resume-box{

// background:rgba(255,255,255,0.1);

// border-radius:12px;

// overflow:hidden;

// transition:.3s;

// box-shadow:0 10px 20px rgba(0,0,0,.2);

// }


// .resume-box:hover{

// transform:scale(1.05);

// box-shadow:0 15px 30px rgba(0,0,0,.35);

// }


// .resume-box img{

// width:100%;

// height:280px;

// object-fit:cover;

// }

// `}</style>

// </div>

// )

// }

// export default TotalResumes;






import React from "react";

function TotalResumes(){

const resumes=[
{
id:1,
img:"https://cdn.resume.io/images/examples/resume-example-1.png"
},
{
id:2,
img:"https://cdn.resume.io/images/examples/resume-example-2.png"
},
{
id:3,
img:"https://cdn.resume.io/images/examples/resume-example-3.png"
},
{
id:4,
img:"https://cdn.resume.io/images/examples/resume-example-4.png"
},
{
id:5,
img:"https://cdn.resume.io/images/examples/resume-example-5.png"
},
{
id:6,
img:"https://cdn.resume.io/images/examples/resume-example-6.png"
},
{
id:7,
img:"https://cdn.resume.io/images/examples/resume-example-7.png"
},
{
id:8,
img:"https://cdn.resume.io/images/examples/resume-example-8.png"
}
];

return(

<div className="resume-page">

<h1>NEXTHIRE.AI</h1>

<h2>Total Resumes Uploaded</h2>

{/* TOTAL CARD */}

<div className="resume-card">

<h3>Total Resumes Uploaded</h3>

<p>3,420</p>

</div>


{/* RESUME GRID */}

<div className="resume-grid">

{resumes.map((resume)=>(
<div className="resume-box" key={resume.id}>

<img src={resume.img} alt="resume preview"/>

</div>
))}

</div>


<style>{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Inter,sans-serif;
}

.resume-page{
min-height:100vh;
background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
padding:40px;
color:white;
}

.resume-page h1{
font-size:40px;
margin-bottom:10px;
}

.resume-page h2{
margin-bottom:30px;
}

/* CARD */

.resume-card{
background:rgba(255,255,255,0.15);
backdrop-filter:blur(12px);
border-radius:15px;
padding:30px;
width:350px;
box-shadow:0 10px 30px rgba(0,0,0,.25);
margin-bottom:40px;
transition:.3s;
}

.resume-card:hover{
transform:translateY(-6px);
box-shadow:0 15px 35px rgba(0,0,0,.35);
}

.resume-card p{
font-size:36px;
font-weight:600;
}

/* GRID */

.resume-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
gap:25px;
}

/* RESUME BOX */

.resume-box{
background:rgba(255,255,255,0.1);
border-radius:12px;
overflow:hidden;
transition:.3s;
box-shadow:0 10px 20px rgba(0,0,0,.2);
}

.resume-box:hover{
transform:scale(1.05);
box-shadow:0 15px 30px rgba(0,0,0,.35);
}

.resume-box img{
width:100%;
height:300px;
object-fit:cover;
}

`}</style>

</div>

)

}

export default TotalResumes;