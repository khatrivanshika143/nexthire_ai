// import React, { useState } from "react";

// function CVScanner() {

// const [file,setFile] = useState(null)

// const handleFile = (e)=>{
// const uploaded = e.target.files[0]
// setFile(uploaded)
// }

// const handleDrop = (e)=>{
// e.preventDefault()
// const uploaded = e.dataTransfer.files[0]
// setFile(uploaded)
// }

// const handleDragOver = (e)=>{
// e.preventDefault()
// }

// return (

// <div className="scanner-container">

// <div className="left-panel">
// <h1>NEXTHIRE.AI</h1>
// <p>
// Upload and scan candidate resumes using AI powered
// CV parsing and skill extraction.
// </p>
// </div>


// <div className="scanner-card">

// <h2>AI Resume Scanner</h2>
// <p className="subtitle">
// Upload a resume and let AI analyze skills, experience and fit.
// </p>

// <div 
// className="upload-box"
// onDrop={handleDrop}
// onDragOver={handleDragOver}
// >

// <input 
// type="file"
// accept=".pdf,.doc,.docx"
// onChange={handleFile}
// />

// <p>Drag & Drop Resume</p>
// <span>or click to upload</span>

// </div>

// {file && (
// <div className="file-preview">
// 📄 {file.name}
// </div>
// )}

// <button className="scan-btn">
// Scan Resume
// </button>

// </div>


// <style>{`

// *{
// box-sizing:border-box;
// margin:0;
// padding:0;
// font-family:Inter,sans-serif;
// }


// .scanner-container{
// height:100vh;
// display:flex;
// align-items:center;
// justify-content:space-between;
// padding:80px;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// overflow:hidden;
// }


// /* LEFT PANEL */

// .left-panel{
// color:white;
// max-width:500px;
// animation:slideLeft 1s ease;
// }

// .left-panel h1{
// font-size:50px;
// margin-bottom:20px;
// letter-spacing:1px;
// }

// .left-panel p{
// font-size:18px;
// opacity:.9;
// line-height:1.6;
// }

// @keyframes slideLeft{
// from{
// opacity:0;
// transform:translateX(-40px);
// }
// to{
// opacity:1;
// transform:translateX(0);
// }
// }


// /* SCANNER CARD */

// .scanner-card{

// width:420px;
// padding:40px;
// border-radius:20px;

// background:rgba(255,255,255,0.15);
// backdrop-filter:blur(15px);

// color:white;

// box-shadow:0 15px 40px rgba(0,0,0,0.25);

// animation:slideRight 1s ease;

// transition:transform .4s;
// }

// .scanner-card:hover{
// transform:translateY(-10px);
// }

// @keyframes slideRight{
// from{
// opacity:0;
// transform:translateX(40px);
// }
// to{
// opacity:1;
// transform:translateX(0);
// }
// }

// .scanner-card h2{
// font-size:28px;
// margin-bottom:5px;
// }

// .subtitle{
// font-size:14px;
// margin-bottom:30px;
// opacity:.85;
// }


// /* UPLOAD BOX */

// .upload-box{

// border:2px dashed rgba(255,255,255,.5);
// border-radius:12px;

// padding:40px;
// text-align:center;
// cursor:pointer;

// position:relative;

// transition:all .4s;

// }

// .upload-box:hover{

// background:rgba(255,255,255,0.1);

// border-color:white;

// transform:scale(1.03);

// box-shadow:0 0 15px rgba(255,255,255,.3);

// }

// .upload-box input{
// position:absolute;
// width:100%;
// height:100%;
// opacity:0;
// cursor:pointer;
// left:0;
// top:0;
// }

// .upload-box p{
// font-size:16px;
// margin-bottom:5px;
// }

// .upload-box span{
// font-size:12px;
// opacity:.8;
// }


// /* FILE PREVIEW */

// .file-preview{
// margin-top:20px;
// padding:10px;
// border-radius:8px;
// background:rgba(255,255,255,.2);
// font-size:14px;
// }


// /* SCAN BUTTON */

// .scan-btn{

// margin-top:25px;
// width:100%;
// padding:12px;

// border:none;
// border-radius:25px;

// background:white;
// color:#5f7c8a;

// font-weight:600;

// cursor:pointer;

// transition:all .3s;

// }

// .scan-btn:hover{

// background:#ffffff;

// transform:scale(1.05);

// box-shadow:0 0 20px rgba(255,255,255,.7);

// }


// /* RESPONSIVE */

// @media(max-width:900px){

// .scanner-container{
// flex-direction:column;
// justify-content:center;
// text-align:center;
// padding:40px;
// }

// .left-panel{
// margin-bottom:40px;
// }

// }

// `}</style>


// </div>

// )

// }

// export default CVScanner;






import React, { useState } from "react";

function CVScanner() {

const [file,setFile] = useState(null)

const handleFile = (e)=>{
const uploaded = e.target.files[0]
setFile(uploaded)
}

const handleDrop = (e)=>{
e.preventDefault()
const uploaded = e.dataTransfer.files[0]
setFile(uploaded)
}

const handleDragOver = (e)=>{
e.preventDefault()
}

return (

<div className="scanner-container">

<div className="left-panel">
<h1>NEXTHIRE.AI</h1>
<p>
Upload and scan candidate resumes using AI powered
CV parsing and skill extraction.
</p>
</div>


<div className="scanner-card">

<h2>AI Resume Scanner</h2>

<p className="subtitle">
Upload a resume and let AI analyze skills, experience and fit.
</p>


<div 
className="upload-box"
onDrop={handleDrop}
onDragOver={handleDragOver}
>

<input 
type="file"
accept=".pdf,.doc,.docx"
onChange={handleFile}
/>

<div className="upload-content">
<h3>📄 Upload Resume</h3>
<p>Drag & Drop your resume here</p>
<span>or click to browse files</span>
</div>

</div>


{file && (
<div className="file-preview">
📄 {file.name}
</div>
)}

<button className="scan-btn">
Scan Resume
</button>

</div>


<style>{`

*{
box-sizing:border-box;
margin:0;
padding:0;
font-family:Inter,sans-serif;
}


.scanner-container{
height:100vh;
display:flex;
align-items:center;
justify-content:space-between;
padding:80px;
background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
overflow:hidden;
}


/* LEFT PANEL */

.left-panel{
color:white;
max-width:500px;
animation:slideLeft 1s ease;
}

.left-panel h1{
font-size:50px;
margin-bottom:20px;
letter-spacing:1px;
}

.left-panel p{
font-size:18px;
opacity:.9;
line-height:1.6;
}


@keyframes slideLeft{
from{
opacity:0;
transform:translateX(-40px);
}
to{
opacity:1;
transform:translateX(0);
}
}


/* SCANNER CARD */

.scanner-card{

width:450px;
padding:40px;
border-radius:20px;

background:rgba(255,255,255,0.15);
backdrop-filter:blur(15px);

color:white;

box-shadow:0 15px 40px rgba(0,0,0,0.25);

animation:slideRight 1s ease;

transition:transform .4s;
}

.scanner-card:hover{
transform:translateY(-10px);
}


@keyframes slideRight{
from{
opacity:0;
transform:translateX(40px);
}
to{
opacity:1;
transform:translateX(0);
}
}

.scanner-card h2{
font-size:28px;
margin-bottom:5px;
}

.subtitle{
font-size:14px;
margin-bottom:30px;
opacity:.85;
}


/* BIG UPLOAD BOX */

.upload-box{

border:3px dashed rgba(255,255,255,.6);
border-radius:15px;

min-height:220px;

display:flex;
align-items:center;
justify-content:center;

text-align:center;

cursor:pointer;

position:relative;

transition:all .4s;

}

.upload-box:hover{

background:rgba(255,255,255,0.12);

border-color:white;

transform:scale(1.03);

box-shadow:0 0 20px rgba(255,255,255,.35);

}


.upload-box input{

position:absolute;

width:100%;
height:100%;

opacity:0;

cursor:pointer;

left:0;
top:0;

}


.upload-content h3{
font-size:20px;
margin-bottom:8px;
}

.upload-content p{
font-size:16px;
margin-bottom:6px;
}

.upload-content span{
font-size:13px;
opacity:.8;
}


/* FILE PREVIEW */

.file-preview{

margin-top:20px;

padding:12px;

border-radius:8px;

background:rgba(255,255,255,.2);

font-size:14px;

}


/* SCAN BUTTON */

.scan-btn{

margin-top:25px;

width:100%;

padding:13px;

border:none;

border-radius:25px;

background:white;

color:#5f7c8a;

font-weight:600;

font-size:15px;

cursor:pointer;

transition:all .3s;

}

.scan-btn:hover{

transform:scale(1.05);

box-shadow:0 0 20px rgba(255,255,255,.7);

}


/* RESPONSIVE */

@media(max-width:900px){

.scanner-container{
flex-direction:column;
justify-content:center;
text-align:center;
padding:40px;
}

.left-panel{
margin-bottom:40px;
}

}

`}</style>


</div>

)

}

export default CVScanner