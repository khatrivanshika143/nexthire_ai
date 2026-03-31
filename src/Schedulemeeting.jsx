// import React, { useState, useEffect } from "react";

// function ScheduledMeetings(){

// const names=[
// "Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan",
// "Neha","Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera"
// ];

// const companies=[
// "TCS","Infosys","Wipro","HCL","Tech Mahindra",
// "Google India","Amazon India","Flipkart","Zoho","Paytm"
// ];

// const places=[
// "Bangalore","Hyderabad","Pune","Mumbai","Delhi",
// "Chennai","Noida","Gurgaon"
// ];

// const days=["Monday","Tuesday","Wednesday","Thursday","Friday"];

// const times=[
// "09:30 AM IST","10:00 AM IST","10:30 AM IST","11:00 AM IST",
// "12:00 PM IST","01:30 PM IST","02:00 PM IST","03:30 PM IST",
// "04:00 PM IST","05:30 PM IST"
// ];

// const generateMeetings=()=>{

// let meetings=[];

// for(let i=1;i<=200;i++){

// const name=names[Math.floor(Math.random()*names.length)];
// const company=companies[Math.floor(Math.random()*companies.length)];
// const place=places[Math.floor(Math.random()*places.length)];
// const day=days[Math.floor(Math.random()*days.length)];
// const time=times[Math.floor(Math.random()*times.length)];

// const date=`${Math.floor(Math.random()*28)+1}/07/2026`;

// meetings.push({
// id:i,
// name,
// company,
// place,
// day,
// date,
// time
// });

// }

// return meetings;

// };

// const [meetings,setMeetings]=useState([]);

// useEffect(()=>{
// setMeetings(generateMeetings());
// },[]);

// const handleReminder=(meeting)=>{
// alert(
// `Reminder Set ✅\n\nCandidate: ${meeting.name}\nCompany: ${meeting.company}\nDate: ${meeting.date}\nTime: ${meeting.time}`
// );
// };

// return(

// <div className="meeting-page">

// <h1>NEXTHIRE.AI</h1>
// <h2>Scheduled Meetings</h2>

// <div className="table-container">

// <table>

// <thead>
// <tr>
// <th>S.No</th>
// <th>Candidate</th>
// <th>Company</th>
// <th>Place</th>
// <th>Day</th>
// <th>Date</th>
// <th>Time (IST)</th>
// <th>Reminder</th>
// </tr>
// </thead>

// <tbody>

// {meetings.map((m,index)=>(
// <tr key={index}>

// <td>{m.id}</td>
// <td>{m.name}</td>
// <td>{m.company}</td>
// <td>{m.place}</td>
// <td>{m.day}</td>
// <td>{m.date}</td>
// <td>{m.time}</td>

// <td>
// <button
// className="remind-btn"
// onClick={()=>handleReminder(m)}
// >
// Remind
// </button>
// </td>

// </tr>
// ))}

// </tbody>

// </table>

// </div>

// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }

// .meeting-page{
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// padding:40px;
// color:white;
// }

// .meeting-page h1{
// font-size:42px;
// margin-bottom:10px;
// }

// .meeting-page h2{
// margin-bottom:30px;
// }

// /* TABLE CONTAINER */

// .table-container{
// background:rgba(255,255,255,0.15);
// backdrop-filter:blur(12px);
// border-radius:15px;
// padding:20px;
// max-height:70vh;
// overflow-y:auto;
// box-shadow:0 10px 30px rgba(0,0,0,.25);
// }

// /* TABLE */

// table{
// width:100%;
// border-collapse:collapse;
// color:white;
// }

// thead{
// background:rgba(255,255,255,0.2);
// }

// th,td{
// padding:12px 15px;
// text-align:left;
// font-size:14px;
// }

// th{
// font-weight:600;
// }

// tbody tr{
// border-bottom:1px solid rgba(255,255,255,.2);
// transition:.3s;
// }

// tbody tr:hover{
// background:rgba(255,255,255,0.15);
// transform:scale(1.01);
// }

// /* REMIND BUTTON */

// .remind-btn{
// background:white;
// color:#5f7c8a;
// border:none;
// padding:6px 12px;
// border-radius:8px;
// cursor:pointer;
// font-weight:500;
// transition:.3s;
// }

// .remind-btn:hover{
// transform:scale(1.08);
// box-shadow:0 0 10px rgba(255,255,255,.6);
// }

// `}</style>

// </div>

// )

// }

// export default ScheduledMeetings;




import React, { useState, useEffect } from "react";

function Schedulemeeting() {

const names = [
"Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan",
"Neha","Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera"
];

const companies = [
"TCS","Infosys","Wipro","HCL","Tech Mahindra",
"Google India","Amazon India","Flipkart","Zoho","Paytm"
];

const places = [
"Bangalore","Hyderabad","Pune","Mumbai","Delhi",
"Chennai","Noida","Gurgaon"
];

const days = ["Monday","Tuesday","Wednesday","Thursday","Friday"];

const times = [
"09:30 AM IST","10:00 AM IST","10:30 AM IST","11:00 AM IST",
"12:00 PM IST","01:30 PM IST","02:00 PM IST","03:30 PM IST",
"04:00 PM IST","05:30 PM IST"
];

const generateMeetings = () => {

let meetings = [];

for (let i = 1; i <= 200; i++) {

const name = names[Math.floor(Math.random()*names.length)];
const company = companies[Math.floor(Math.random()*companies.length)];
const place = places[Math.floor(Math.random()*places.length)];
const day = days[Math.floor(Math.random()*days.length)];
const time = times[Math.floor(Math.random()*times.length)];

const date = `${Math.floor(Math.random()*28)+1}/07/2026`;

meetings.push({
id: i,
name: name,
company: company,
place: place,
day: day,
date: date,
time: time
});

}

return meetings;

};

const [meetings, setMeetings] = useState([]);

useEffect(() => {
setMeetings(generateMeetings());
}, []);

const handleReminder = (meeting) => {
alert(
"Reminder Set ✅\n\nCandidate: " +
meeting.name +
"\nCompany: " +
meeting.company +
"\nDate: " +
meeting.date +
"\nTime: " +
meeting.time
);
};

return (

<div className="meeting-page">

<h1>NEXTHIRE.AI</h1>
<h2>Scheduled Meetings</h2>

<div className="table-container">

<table>

<thead>
<tr>
<th>S.No</th>
<th>Candidate</th>
<th>Company</th>
<th>Place</th>
<th>Day</th>
<th>Date</th>
<th>Time (IST)</th>
<th>Reminder</th>
</tr>
</thead>

<tbody>

{meetings.map((m) => (

<tr key={m.id}>

<td>{m.id}</td>
<td>{m.name}</td>
<td>{m.company}</td>
<td>{m.place}</td>
<td>{m.day}</td>
<td>{m.date}</td>
<td>{m.time}</td>

<td>
<button
className="remind-btn"
onClick={() => handleReminder(m)}
>
Remind
</button>
</td>

</tr>

))}

</tbody>

</table>

</div>

<style>{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Inter,sans-serif;
}

.meeting-page{
min-height:100vh;
background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
padding:40px;
color:white;
}

.meeting-page h1{
font-size:42px;
margin-bottom:10px;
}

.meeting-page h2{
margin-bottom:30px;
}

.table-container{
background:rgba(255,255,255,0.15);
backdrop-filter:blur(12px);
border-radius:15px;
padding:20px;
max-height:70vh;
overflow-y:auto;
box-shadow:0 10px 30px rgba(0,0,0,.25);
}

table{
width:100%;
border-collapse:collapse;
color:white;
}

thead{
background:rgba(255,255,255,0.2);
}

th,td{
padding:12px 15px;
text-align:left;
font-size:14px;
}

th{
font-weight:600;
}

tbody tr{
border-bottom:1px solid rgba(255,255,255,.2);
transition:.3s;
}

tbody tr:hover{
background:rgba(255,255,255,0.15);
transform:scale(1.01);
}

.remind-btn{
background:white;
color:#5f7c8a;
border:none;
padding:6px 12px;
border-radius:8px;
cursor:pointer;
font-weight:500;
transition:.3s;
}

.remind-btn:hover{
transform:scale(1.08);
box-shadow:0 0 10px rgba(255,255,255,.6);
}

`}</style>

</div>

);

}

export default Schedulemeeting;    

