import React from "react";
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
BarElement,
Title,
Tooltip,
Legend
} from "chart.js";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
BarElement,
Title,
Tooltip,
Legend
);

function AdminDashboard() {

const userData = {
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[
{
label:"Daily Users",
data:[5,8,6,12,9,14,7],
borderColor:"#ffffff",
backgroundColor:"rgba(255,255,255,0.3)",
tension:0.4
}
]
};

const resumeData = {
labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"],
datasets:[
{
label:"Resumes Uploaded",
data:[50,65,80,70,90,110,95,120],
backgroundColor:"rgba(255,255,255,0.7)"
}
]
};

const activities = [
"User John registered",
"Resume uploaded by Sarah",
"Meeting scheduled with candidate Alex",
"AI scanned 15 resumes",
"Admin reviewed candidate shortlist"
];

return (

<div className="dashboard">

<div className="header">
<h1>NEXTHIRE.AI </h1>
</div>

<div className="header">
<h1>Admin Dashboard</h1>
</div>

{/* STAT CARDS */}

<div className="stats">

<div className="card">
<h3>Total Registered Users</h3>
<p>93,245</p>
</div>

<div className="card">
<h3>Total Resumes Uploaded</h3>
<p>3,420</p>
</div>

<div className="card">
<h3>Scheduled Meetings</h3>
<p>100</p>
</div>

<div className="card">
<h3>Deleted User</h3>
<p>10</p>
</div>

</div>


{/* CHARTS */}

<div className="charts">

<div className="chart-card">

<h3>Daily User Enrollment</h3>

<Line data={userData}/>

</div>


<div className="chart-card">

<h3>Monthly Resume Uploads</h3>

<Bar data={resumeData}/>

</div>

</div>


{/* RECENT ACTIVITY */}

<div className="activity">

<h3>Recent Activities</h3>

<ul>
{activities.map((act,i)=>(
<li key={i}>{act}</li>
))}
</ul>

</div>



<style>{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Inter,sans-serif;
}

.dashboard{

min-height:100vh;

padding:60px;

background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);

color:white;

}


/* HEADER */

.header h1{

margin-bottom:40px;

font-size:36px;

}


/* STATS */

.stats{

display:grid;

grid-template-columns:repeat(auto-fit,minmax(220px,1fr));

gap:25px;

margin-bottom:40px;

}

.card{

background:rgba(255,255,255,0.15);

backdrop-filter:blur(15px);

padding:25px;

border-radius:15px;

box-shadow:0 10px 25px rgba(0,0,0,.25);

transition:.3s;

}

.card:hover{

transform:translateY(-8px);

box-shadow:0 15px 35px rgba(0,0,0,.35);

}

.card h3{

font-size:16px;

margin-bottom:10px;

opacity:.9;

}

.card p{

font-size:28px;

font-weight:600;

}


/* CHARTS */

.charts{

display:grid;

grid-template-columns:1fr 1fr;

gap:30px;

margin-bottom:40px;

}

.chart-card{

background:rgba(255,255,255,0.15);

backdrop-filter:blur(15px);

padding:25px;

border-radius:15px;

transition:.3s;

}

.chart-card:hover{

transform:translateY(-8px);

box-shadow:0 15px 35px rgba(0,0,0,.35);

}

.chart-card h3{

margin-bottom:20px;

}


/* ACTIVITY */

.activity{

background:rgba(255,255,255,0.15);

backdrop-filter:blur(15px);

padding:25px;

border-radius:15px;

transition:.3s;

}

.activity:hover{

transform:translateY(-8px);

box-shadow:0 15px 35px rgba(0,0,0,.35);

}

.activity ul{

list-style:none;

margin-top:15px;

}

.activity li{

padding:10px 0;

border-bottom:1px solid rgba(255,255,255,.2);

font-size:14px;

}


/* RESPONSIVE */

@media(max-width:900px){

.charts{

grid-template-columns:1fr;

}

}

`}</style>

</div>

)

}

export default AdminDashboard;




// import React from "react";
// import {
// Chart as ChartJS,
// CategoryScale,
// LinearScale,
// PointElement,
// LineElement,
// BarElement,
// ArcElement,
// Tooltip,
// Legend
// } from "chart.js";

// import { Line, Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
// CategoryScale,
// LinearScale,
// PointElement,
// LineElement,
// BarElement,
// ArcElement,
// Tooltip,
// Legend
// );

// function AdminDashboard(){

// const skillData = {
// labels:["Algorithms","Backend","System Design","Frontend"],
// datasets:[
// {
// label:"Skill Score",
// data:[85,90,78,82],
// backgroundColor:"rgba(255,255,255,0.7)"
// }
// ]
// };

// const trendData = {
// labels:["1","2","3","4","5"],
// datasets:[
// {
// label:"Interview Score",
// data:[65,72,78,84,88],
// borderColor:"#ffffff",
// backgroundColor:"rgba(255,255,255,0.3)",
// tension:0.4
// }
// ]
// };

// const topicData = {
// labels:["Algorithms","Backend","System Design"],
// datasets:[
// {
// data:[40,35,25],
// backgroundColor:[
// "#ffffff",
// "#dff5f0",
// "#bcd9c8"
// ]
// }
// ]
// };

// return(

// <div className="dashboard">

// {/* SIDEBAR */}

// <div className="sidebar">
// <h2>NextHire AI</h2>

// <ul>
// <li>Dashboard</li>
// <li>Start Interview</li>
// <li>Reports</li>
// <li>Practice</li>
// <li>Settings</li>
// </ul>

// </div>


// {/* MAIN CONTENT */}

// <div className="main">

// <h1>Interview Analytics</h1>


// {/* TOP CARDS */}

// <div className="top-cards">

// <div className="card">
// <h3>Total Interviews</h3>
// <p>24</p>
// </div>

// <div className="card">
// <h3>Average Score</h3>
// <p>82%</p>
// </div>

// <div className="card">
// <h3>Best Skill</h3>
// <p>Backend</p>
// </div>

// <div className="card">
// <h3>Weak Area</h3>
// <p>System Design</p>
// </div>

// </div>


// {/* CHARTS */}

// <div className="charts">

// <div className="chart-card">

// <h3>Skill Performance</h3>

// <Bar data={skillData}/>

// </div>

// <div className="chart-card">

// <h3>Interview Trend</h3>

// <Line data={trendData}/>

// </div>

// </div>


// {/* BOTTOM SECTION */}

// <div className="bottom">

// <div className="chart-card">

// <h3>Topic Distribution</h3>

// <Pie data={topicData}/>

// </div>


// <div className="recent">

// <h3>Recent Interviews</h3>

// <ul>
// <li>Frontend Interview <span>84%</span></li>
// <li>Backend Interview <span>88%</span></li>
// <li>System Design <span>76%</span></li>
// </ul>

// </div>

// </div>

// </div>



// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }

// .dashboard{
// display:flex;
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// color:white;
// }

// /* SIDEBAR */

// .sidebar{
// width:220px;
// background:rgba(255,255,255,0.1);
// backdrop-filter:blur(10px);
// padding:30px;
// }

// .sidebar h2{
// margin-bottom:30px;
// }

// .sidebar ul{
// list-style:none;
// }

// .sidebar li{
// padding:12px 0;
// cursor:pointer;
// opacity:.9;
// }

// .sidebar li:hover{
// opacity:1;
// transform:translateX(5px);
// }

// /* MAIN */

// .main{
// flex:1;
// padding:40px;
// }

// .main h1{
// margin-bottom:30px;
// }

// /* TOP CARDS */

// .top-cards{
// display:grid;
// grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
// gap:20px;
// margin-bottom:30px;
// }

// .card{
// background:rgba(255,255,255,0.15);
// padding:20px;
// border-radius:12px;
// backdrop-filter:blur(10px);
// transition:.3s;
// }

// .card:hover{
// transform:translateY(-6px);
// box-shadow:0 10px 20px rgba(0,0,0,.3);
// }

// .card h3{
// font-size:14px;
// opacity:.9;
// }

// .card p{
// font-size:26px;
// font-weight:600;
// margin-top:5px;
// }

// /* CHARTS */

// .charts{
// display:grid;
// grid-template-columns:1fr 1fr;
// gap:25px;
// margin-bottom:25px;
// }

// .chart-card{
// background:rgba(255,255,255,0.15);
// padding:25px;
// border-radius:12px;
// backdrop-filter:blur(10px);
// transition:.3s;
// }

// .chart-card:hover{
// transform:translateY(-6px);
// }

// /* BOTTOM */

// .bottom{
// display:grid;
// grid-template-columns:1fr 1fr;
// gap:25px;
// }

// .recent{
// background:rgba(255,255,255,0.15);
// padding:25px;
// border-radius:12px;
// }

// .recent ul{
// list-style:none;
// margin-top:15px;
// }

// .recent li{
// display:flex;
// justify-content:space-between;
// padding:10px 0;
// border-bottom:1px solid rgba(255,255,255,.2);
// }

// /* RESPONSIVE */

// @media(max-width:900px){

// .dashboard{
// flex-direction:column;
// }

// .sidebar{
// width:100%;
// }

// .charts{
// grid-template-columns:1fr;
// }

// .bottom{
// grid-template-columns:1fr;
// }

// }

// `}</style>

// </div>

// )

// }

// export default AdminDashboard;





// import React from "react";
// import {
// Chart as ChartJS,
// CategoryScale,
// LinearScale,
// PointElement,
// LineElement,
// BarElement,
// ArcElement,
// Tooltip,
// Legend
// } from "chart.js";

// import { Line, Bar, Pie } from "react-chartjs-2";

// ChartJS.register(
// CategoryScale,
// LinearScale,
// PointElement,
// LineElement,
// BarElement,
// ArcElement,
// Tooltip,
// Legend
// );

// function AdminDashboard(){

// /* Skill Performance */
// const skillData={
// labels:["Algorithms","Backend","System Design","Frontend"],
// datasets:[
// {
// label:"Skill Score",
// data:[85,90,78,82],
// backgroundColor:"rgba(255,255,255,0.8)"
// }
// ]
// };

// /* Interview Trend */
// const trendData={
// labels:["1","2","3","4","5"],
// datasets:[
// {
// label:"Interview Score",
// data:[65,72,78,84,88],
// borderColor:"#ffffff",
// backgroundColor:"rgba(255,255,255,0.2)",
// tension:0.4
// }
// ]
// };

// /* Topic Distribution */
// const topicData={
// labels:["Algorithms","Backend","System Design"],
// datasets:[
// {
// data:[40,35,25],
// backgroundColor:["#ffffff","#dff5f0","#bcd9c8"]
// }
// ]
// };

// return(

// <div className="dashboard">

// {/* SIDEBAR */}

// <div className="sidebar">

// <h2>NextHire AI</h2>

// <ul>
// <li>Dashboard</li>
// <li>Reports</li>
// <li>Practice</li>
// <li>Settings</li>
// </ul>

// </div>


// {/* MAIN */}

// <div className="main">

// <div className="header">

// <button className="back-btn">← Back</button>

// <h1>ADMIN DASHBOARD</h1>

// </div>


// {/* ANALYTICS CARDS */}

// <div className="stats">

// <div className="card">
// <h4>Total Resumes Uploads</h4>
// <p>24</p>
// </div>

// <div className="card">
// <h4>Total Enroll Users</h4>
// <p>82%</p>
// </div>


// </div>


// {/* CHART SECTION */}

// <div className="charts">

// <div className="chart-card">

// <h3>Skill Performance</h3>

// <Bar data={skillData}/>

// </div>


// <div className="chart-card">

// <h3>Interview Trend</h3>

// <Line data={trendData}/>

// </div>

// </div>


// {/* LOWER SECTION */}

// <div className="bottom">

// <div className="chart-card">

// <h3>Topic Distribution</h3>

// <Pie data={topicData}/>

// </div>


// <div className="recent">

// <h3>Recent Interviews</h3>

// <ul>

// <li>
// Frontend Interview
// <span>84%</span>
// </li>

// <li>
// Backend Interview
// <span>88%</span>
// </li>

// <li>
// System Design
// <span>76%</span>
// </li>

// </ul>

// </div>

// </div>

// </div>



// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }

// /* DASHBOARD */

// .dashboard{
// display:flex;
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// color:white;
// }

// /* SIDEBAR */

// .sidebar{
// width:230px;
// background:rgba(255,255,255,0.1);
// backdrop-filter:blur(10px);
// padding:30px;
// }

// .sidebar h2{
// margin-bottom:35px;
// }

// .sidebar ul{
// list-style:none;
// }

// .sidebar li{
// padding:12px 0;
// cursor:pointer;
// transition:.3s;
// }

// .sidebar li:hover{
// transform:translateX(6px);
// opacity:1;
// }


// /* MAIN */

// .main{
// flex:1;
// padding:40px;
// }


// /* HEADER */

// .header{
// display:flex;
// align-items:center;
// gap:15px;
// margin-bottom:30px;
// }

// .back-btn{
// background:white;
// border:none;
// padding:6px 12px;
// border-radius:8px;
// cursor:pointer;
// font-weight:500;
// }


// /* STATS */

// .stats{
// display:grid;
// grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
// gap:20px;
// margin-bottom:30px;
// }

// .card{
// background:rgba(255,255,255,0.15);
// padding:20px;
// border-radius:12px;
// backdrop-filter:blur(10px);
// transition:.3s;
// }

// .card:hover{
// transform:translateY(-6px);
// box-shadow:0 10px 20px rgba(0,0,0,.3);
// }

// .card h4{
// font-size:14px;
// opacity:.9;
// }

// .card p{
// font-size:28px;
// margin-top:5px;
// font-weight:600;
// }


// /* CHARTS */

// .charts{
// display:grid;
// grid-template-columns:1fr 1fr;
// gap:25px;
// margin-bottom:25px;
// }

// .chart-card{
// background:rgba(255,255,255,0.15);
// padding:25px;
// border-radius:12px;
// backdrop-filter:blur(10px);
// transition:.3s;
// }

// .chart-card:hover{
// transform:translateY(-6px);
// box-shadow:0 10px 20px rgba(0,0,0,.3);
// }

// .chart-card h3{
// margin-bottom:15px;
// }


// /* BOTTOM */

// .bottom{
// display:grid;
// grid-template-columns:1fr 1fr;
// gap:25px;
// }

// .recent{
// background:rgba(255,255,255,0.15);
// padding:25px;
// border-radius:12px;
// backdrop-filter:blur(10px);
// }

// .recent ul{
// list-style:none;
// margin-top:15px;
// }

// .recent li{
// display:flex;
// justify-content:space-between;
// padding:10px 0;
// border-bottom:1px solid rgba(255,255,255,.2);
// }


// /* RESPONSIVE */

// @media(max-width:900px){

// .dashboard{
// flex-direction:column;
// }

// .sidebar{
// width:100%;
// }

// .charts{
// grid-template-columns:1fr;
// }

// .bottom{
// grid-template-columns:1fr;
// }

// }

// `}</style>

// </div>

// )

// }

// export default AdminDashboard;








// import React from "react";

//  function AdminDashboard() {

//   const stats = [
//     {
//       title: "Total Candidates Enrolled",
//       value: 20000,
//       sub: "Students: 780 | Working Professionals: 460",
//       icon: "👥",
//     },
//     {
//       title: "Total Resumes Generated",
//       value: 3000,
//       sub: "AI-generated resumes created",
//       icon: "📄",
//     },
//     {
//       title: "Suggested Jobs",
//       value: 1500,
//       sub: "AI matched opportunities",
//       icon: "💡",
//     },
//     {
//       title: "Applied Jobs",
//       value: 2500,
//       sub: "Applications submitted",
//       icon: "📌",
//     },
//   ];

//   return (
//     <div style={styles.container}>

//       {/* HERO HEADER */}
//       <section style={styles.heroSection}>
//         <div style={styles.heroContent}>
//           <h1 style={styles.mainHeading}>NextHire AI Admin Dashboard</h1>
//           <p style={styles.subText}>
//             Monitor candidate activity, resumes, and job engagement in real time
//           </p>
//         </div>
//       </section>

//       {/* DASHBOARD CARDS */}
//       <section style={styles.dashboardSection}>
//         <div style={styles.grid}>
//           {stats.map((card, index) => (
//             <div key={index} style={styles.card} className="dashboard-card">
//               <div style={styles.icon}>{card.icon}</div>
//               <h2 style={styles.cardValue}>{card.value}</h2>
//               <h3 style={styles.cardTitle}>{card.title}</h3>
//               <p style={styles.cardSub}>{card.sub}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* HOVER + GRADIENT ANIMATION STYLE */}
//       <style>
//         {`
//           .dashboard-card {
//             transition: all 0.4s ease;
//             background: linear-gradient(135deg, #ffffff, #f8f9fa);
//           }

//           .dashboard-card:hover {
//             transform: translateY(-10px) scale(1.03);
//             background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//             color: white;
//             box-shadow: 0px 20px 40px rgba(0,0,0,0.2);
//           }

//           .dashboard-card:hover h2,
//           .dashboard-card:hover h3,
//           .dashboard-card:hover p {
//             color: white;
//           }
//         `}
//       </style>

//     </div>
//   );
// }

// const styles = {
//   container: {
//     fontFamily: "Inter, sans-serif",
//   },

//   heroSection: {
//     minHeight: "40vh",
//     background: "linear-gradient(135deg, #5f7c8a, #7f9f8b)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     textAlign: "center",
//     color: "white",
//   },

//   heroContent: {
//     maxWidth: "900px",
//   },

//   mainHeading: {
//     fontSize: "50px",
//     fontWeight: "600",
//     marginBottom: "10px",
//   },

//   subText: {
//     fontSize: "20px",
//     opacity: "0.9",
//   },

//   dashboardSection: {
//     padding: "80px 10%",
//     background: "#f8f9fa",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
//     gap: "30px",
//   },

//   card: {
//     padding: "40px",
//     borderRadius: "18px",
//     textAlign: "center",
//     boxShadow: "0px 10px 25px rgba(0,0,0,0.08)",
//     cursor: "pointer",
//   },

//   icon: {
//     fontSize: "40px",
//     marginBottom: "10px",
//   },

//   cardValue: {
//     fontSize: "42px",
//     fontWeight: "700",
//     marginBottom: "10px",
//   },

//   cardTitle: {
//     fontSize: "20px",
//     marginBottom: "8px",
//   },

//   cardSub: {
//     fontSize: "15px",
//     opacity: "0.8",
//   },
// };
// export default AdminDashboard