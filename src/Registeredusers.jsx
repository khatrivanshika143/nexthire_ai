// import React, { useState, useEffect } from "react";

// function RegisteredUsers(){

// const firstNames=[
// "Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan","Neha",
// "Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera","Nisha","Ankit"
// ];

// const lastNames=[
// "Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
// ];


// /* Generate Random Users */

// const generateUsers=()=>{

// let users=[];

// for(let i=1;i<=250;i++){

// let name=
// firstNames[Math.floor(Math.random()*firstNames.length)]+" "+
// lastNames[Math.floor(Math.random()*lastNames.length)];

// let phone="9"+Math.floor(100000000+Math.random()*900000000);

// let userId="NH"+(1000+i);

// let password="pass"+Math.floor(Math.random()*9999);

// users.push({
// id:i,
// name,
// phone,
// userId,
// password
// })

// }

// return users;

// };

// const [users,setUsers]=useState([]);

// useEffect(()=>{

// setUsers(generateUsers());

// },[]);

// return(

// <div className="users-page">

// <h1>NEXTHIRE.AI</h1>
// <h2>Registered Users</h2>


// <div className="table-container">

// <table>

// <thead>

// <tr>
// <th>S.No</th>
// <th>Name</th>
// <th>Phone Number</th>
// <th>User ID</th>
// <th>Password</th>
// </tr>

// </thead>


// <tbody>

// {users.map((user,index)=>(

// <tr key={index}>

// <td>{user.id}</td>
// <td>{user.name}</td>
// <td>{user.phone}</td>
// <td>{user.userId}</td>
// <td>{user.password}</td>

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

// .users-page{

// min-height:100vh;

// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);

// padding:40px;

// color:white;

// }


// .users-page h1{
// font-size:42px;
// margin-bottom:10px;
// }

// .users-page h2{
// margin-bottom:30px;
// }


// /* TABLE */

// .table-container{

// background:rgba(255,255,255,0.15);

// backdrop-filter:blur(12px);

// border-radius:15px;

// padding:20px;

// overflow-y:auto;

// max-height:70vh;

// box-shadow:0 10px 30px rgba(0,0,0,.25);

// }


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


// `}</style>


// </div>

// )

// }

// export default RegisteredUsers;



// import React, { useState, useEffect } from "react";

// function Registeredusers(){

// const firstNames=[
// "Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan","Neha",
// "Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera","Nisha","Ankit"
// ];

// const lastNames=[
// "Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
// ];


// /* Generate Random Users */

// const generateUsers=()=>{

// let users=[];

// for(let i=1;i<=250;i++){

// let name=
// firstNames[Math.floor(Math.random()*firstNames.length)]+" "+
// lastNames[Math.floor(Math.random()*lastNames.length)];

// let phone="9"+Math.floor(100000000+Math.random()*900000000);

// let userId="NH"+(1000+i);

// let password="pass"+Math.floor(Math.random()*9999);

// users.push({
// id:i,
// name,
// phone,
// userId,
// password
// })

// }

// return users;

// };

// const [users,setUsers]=useState([]);
// const [showForm,setShowForm]=useState(false);

// const [newUser,setNewUser]=useState({
// name:"",
// phone:"",
// userId:"",
// password:""
// });

// useEffect(()=>{
// setUsers(generateUsers());
// },[]);


// /* ADD NEW USER */

// const handleAddUser=(e)=>{

// e.preventDefault();

// const user={
// id:users.length+1,
// ...newUser
// };

// setUsers([...users,user]);

// setShowForm(false);

// setNewUser({
// name:"",
// phone:"",
// userId:"",
// password:""
// });

// };


// return(

// <div className="users-page">

// {/* HEADER */}

// <div className="header">

// <button className="back-btn">← Back</button>

// <h1>NEXTHIRE.AI</h1>

// <button
// className="add-btn"
// onClick={()=>setShowForm(true)}
// >
// + Add User
// </button>

// </div>

// <h2>Registered Users</h2>


// <div className="table-container">

// <table>

// <thead>
// <tr>
// <th>S.No</th>
// <th>Name</th>
// <th>Phone Number</th>
// <th>User ID</th>
// <th>Password</th>
// </tr>
// </thead>

// <tbody>

// {users.map((user,index)=>(
// <tr key={index}>
// <td>{index+1}</td>
// <td>{user.name}</td>
// <td>{user.phone}</td>
// <td>{user.userId}</td>
// <td>{user.password}</td>
// </tr>
// ))}

// </tbody>

// </table>

// </div>


// {/* ADD USER MODAL */}

// {showForm && (

// <div className="modal">

// <form className="form" onSubmit={handleAddUser}>

// <h3>Add New User</h3>

// <input
// type="text"
// placeholder="Name"
// value={newUser.name}
// onChange={(e)=>setNewUser({...newUser,name:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="Phone"
// value={newUser.phone}
// onChange={(e)=>setNewUser({...newUser,phone:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="User ID"
// value={newUser.userId}
// onChange={(e)=>setNewUser({...newUser,userId:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="Password"
// value={newUser.password}
// onChange={(e)=>setNewUser({...newUser,password:e.target.value})}
// required
// />

// <div className="form-buttons">

// <button type="submit">Add</button>

// <button
// type="button"
// onClick={()=>setShowForm(false)}
// >
// Cancel
// </button>

// </div>

// </form>

// </div>

// )}


// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }

// .users-page{
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// padding:40px;
// color:white;
// }

// /* HEADER */

// .header{
// display:flex;
// align-items:center;
// justify-content:space-between;
// margin-bottom:20px;
// }

// .back-btn{
// background:white;
// border:none;
// padding:8px 12px;
// border-radius:6px;
// cursor:pointer;
// font-weight:500;
// }

// .add-btn{
// background:#ffffff;
// color:#5f7c8a;
// border:none;
// padding:8px 14px;
// border-radius:8px;
// cursor:pointer;
// font-weight:600;
// transition:.3s;
// }

// .add-btn:hover{
// transform:scale(1.05);
// box-shadow:0 0 10px rgba(255,255,255,.6);
// }

// .users-page h1{
// font-size:36px;
// }

// .users-page h2{
// margin-bottom:25px;
// }

// /* TABLE */

// .table-container{
// background:rgba(255,255,255,0.15);
// backdrop-filter:blur(12px);
// border-radius:15px;
// padding:20px;
// overflow-y:auto;
// max-height:65vh;
// box-shadow:0 10px 30px rgba(0,0,0,.25);
// }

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

// tbody tr{
// border-bottom:1px solid rgba(255,255,255,.2);
// transition:.3s;
// }

// tbody tr:hover{
// background:rgba(255,255,255,0.15);
// transform:scale(1.01);
// }

// /* MODAL */

// .modal{
// position:fixed;
// top:0;
// left:0;
// width:100%;
// height:100%;
// background:rgba(0,0,0,.4);
// display:flex;
// justify-content:center;
// align-items:center;
// }

// .form{
// background:white;
// color:#333;
// padding:30px;
// border-radius:12px;
// width:300px;
// display:flex;
// flex-direction:column;
// gap:10px;
// }

// .form input{
// padding:8px;
// border-radius:5px;
// border:1px solid #ccc;
// }

// .form-buttons{
// display:flex;
// justify-content:space-between;
// margin-top:10px;
// }

// .form button{
// padding:8px;
// border:none;
// border-radius:5px;
// cursor:pointer;
// }

// `}</style>

// </div>

// )

// }

// export default Registeredusers;     





// import React, { useState, useEffect } from "react";

// function Registeredusers(){

// const firstNames=[
// "Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan","Neha",
// "Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera","Nisha","Ankit"
// ];

// const lastNames=[
// "Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
// ];


// /* Generate Random Users */

// const generateUsers=()=>{

// let users=[];

// for(let i=1;i<=250;i++){

// let first=firstNames[Math.floor(Math.random()*firstNames.length)];
// let last=lastNames[Math.floor(Math.random()*lastNames.length)];

// let name=first+" "+last;

// let phone="9"+Math.floor(100000000+Math.random()*900000000);

// let email=(first+"."+last+i+"@gmail.com").toLowerCase();

// let userId="NH"+(1000+i);

// let password="pass"+Math.floor(Math.random()*9999);

// users.push({
// id:i,
// name,
// phone,
// email,
// userId,
// password
// })

// }

// return users;

// };

// const [users,setUsers]=useState([]);
// const [showForm,setShowForm]=useState(false);

// const [newUser,setNewUser]=useState({
// name:"",
// phone:"",
// email:"",
// userId:"",
// password:""
// });

// useEffect(()=>{
// setUsers(generateUsers());
// },[]);


// /* ADD NEW USER */

// const handleAddUser=(e)=>{

// e.preventDefault();

// const user={
// id:users.length+1,
// ...newUser
// };

// setUsers([...users,user]);

// setShowForm(false);

// setNewUser({
// name:"",
// phone:"",
// email:"",
// userId:"",
// password:""
// });

// };


// return(

// <div className="users-page">

// {/* HEADER */}

// <div className="header">

// <button className="back-btn">← Back</button>

// <h1>NEXTHIRE.AI</h1>

// <button
// className="add-btn"
// onClick={()=>setShowForm(true)}
// >
// + Add User
// </button>

// </div>

// <h2>Registered Users</h2>


// <div className="table-container">

// <table>

// <thead>
// <tr>
// <th>S.No</th>
// <th>Name</th>
// <th>Phone Number</th>
// <th>Email</th>
// <th>User ID</th>
// <th>Password</th>
// </tr>
// </thead>

// <tbody>

// {users.map((user,index)=>(
// <tr key={index}>
// <td>{index+1}</td>
// <td>{user.name}</td>
// <td>{user.phone}</td>
// <td>{user.email}</td>
// <td>{user.userId}</td>
// <td>{user.password}</td>
// </tr>
// ))}

// </tbody>

// </table>

// </div>


// {/* ADD USER MODAL */}

// {showForm && (

// <div className="modal">

// <form className="form" onSubmit={handleAddUser}>

// <h3>Add New User</h3>

// <input
// type="text"
// placeholder="Name"
// value={newUser.name}
// onChange={(e)=>setNewUser({...newUser,name:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="Phone"
// value={newUser.phone}
// onChange={(e)=>setNewUser({...newUser,phone:e.target.value})}
// required
// />

// <input
// type="email"
// placeholder="Email"
// value={newUser.email}
// onChange={(e)=>setNewUser({...newUser,email:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="User ID"
// value={newUser.userId}
// onChange={(e)=>setNewUser({...newUser,userId:e.target.value})}
// required
// />

// <input
// type="text"
// placeholder="Password"
// value={newUser.password}
// onChange={(e)=>setNewUser({...newUser,password:e.target.value})}
// required
// />

// <div className="form-buttons">

// <button type="submit">Add</button>

// <button
// type="button"
// onClick={()=>setShowForm(false)}
// >
// Cancel
// </button>

// </div>

// </form>

// </div>

// )}


// <style>{`

// *{
// margin:0;
// padding:0;
// box-sizing:border-box;
// font-family:Inter,sans-serif;
// }

// .users-page{
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// padding:40px;
// color:white;
// }

// /* HEADER */

// .header{
// display:flex;
// align-items:center;
// justify-content:space-between;
// margin-bottom:20px;
// }

// .back-btn{
// background:white;
// border:none;
// padding:8px 12px;
// border-radius:6px;
// cursor:pointer;
// font-weight:500;
// }

// .add-btn{
// background:#ffffff;
// color:#5f7c8a;
// border:none;
// padding:8px 14px;
// border-radius:8px;
// cursor:pointer;
// font-weight:600;
// transition:.3s;
// }

// .add-btn:hover{
// transform:scale(1.05);
// box-shadow:0 0 10px rgba(255,255,255,.6);
// }

// .users-page h1{
// font-size:36px;
// }

// .users-page h2{
// margin-bottom:25px;
// }

// /* TABLE */

// .table-container{
// background:rgba(255,255,255,0.15);
// backdrop-filter:blur(12px);
// border-radius:15px;
// padding:20px;
// overflow-y:auto;
// max-height:65vh;
// box-shadow:0 10px 30px rgba(0,0,0,.25);
// }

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

// tbody tr{
// border-bottom:1px solid rgba(255,255,255,.2);
// transition:.3s;
// }

// tbody tr:hover{
// background:rgba(255,255,255,0.15);
// transform:scale(1.01);
// }

// /* MODAL */

// .modal{
// position:fixed;
// top:0;
// left:0;
// width:100%;
// height:100%;
// background:rgba(0,0,0,.4);
// display:flex;
// justify-content:center;
// align-items:center;
// }

// .form{
// background:white;
// color:#333;
// padding:30px;
// border-radius:12px;
// width:300px;
// display:flex;
// flex-direction:column;
// gap:10px;
// }

// .form input{
// padding:8px;
// border-radius:5px;
// border:1px solid #ccc;
// }

// .form-buttons{
// display:flex;
// justify-content:space-between;
// margin-top:10px;
// }

// .form button{
// padding:8px;
// border:none;
// border-radius:5px;
// cursor:pointer;
// }

// `}</style>

// </div>

// )

// }

// export default Registeredusers;






import React, { useState, useEffect } from "react";

function Registeredusers(){

const firstNames=[
"Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul","Karan","Neha",
"Priya","Ananya","Sneha","Pooja","Aditi","Riya","Simran","Meera","Nisha","Ankit"
];

const lastNames=[
"Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
];


/* Generate Random Users */

const generateUsers=()=>{

let users=[];

for(let i=1;i<=250;i++){

let first=firstNames[Math.floor(Math.random()*firstNames.length)];
let last=lastNames[Math.floor(Math.random()*lastNames.length)];

let name=first+" "+last;

let phone="9"+Math.floor(100000000+Math.random()*900000000);

let email=(first+"."+last+i+"@gmail.com").toLowerCase();

let userId="NH"+(1000+i);

let password="pass"+Math.floor(Math.random()*9999);

users.push({
id:i,
name,
phone,
userId,
password,
email
})

}

return users;

};

const [users,setUsers]=useState([]);
const [showForm,setShowForm]=useState(false);

const [newUser,setNewUser]=useState({
name:"",
phone:"",
userId:"",
password:"",
email:""
});

useEffect(()=>{
setUsers(generateUsers());
},[]);


/* ADD NEW USER */

const handleAddUser=(e)=>{

e.preventDefault();

const user={
id:users.length+1,
...newUser
};

setUsers([...users,user]);

setShowForm(false);

setNewUser({
name:"",
phone:"",
userId:"",
password:"",
email:""
});

};


return(

<div className="users-page">

{/* HEADER */}

<div className="header">

<button className="back-btn">← Back</button>

<h1>NEXTHIRE.AI</h1>

<button
className="add-btn"
onClick={()=>setShowForm(true)}
>
+ Add User
</button>

</div>

<h2>Registered Users</h2>


<div className="table-container">

<table>

<thead>
<tr>
<th>S.No</th>
<th>Name</th>
<th>Phone Number</th>
<th>User ID</th>
<th>Password</th>
<th>Email Address</th>
</tr>
</thead>

<tbody>

{users.map((user,index)=>(
<tr key={index}>
<td>{index+1}</td>
<td>{user.name}</td>
<td>{user.phone}</td>
<td>{user.userId}</td>
<td>{user.password}</td>
<td>{user.email}</td>
</tr>
))}

</tbody>

</table>

</div>


{/* ADD USER MODAL */}

{showForm && (

<div className="modal">

<form className="form" onSubmit={handleAddUser}>

<h3>Add New User</h3>

<input
type="text"
placeholder="Name"
value={newUser.name}
onChange={(e)=>setNewUser({...newUser,name:e.target.value})}
required
/>

<input
type="text"
placeholder="Phone"
value={newUser.phone}
onChange={(e)=>setNewUser({...newUser,phone:e.target.value})}
required
/>

<input
type="text"
placeholder="User ID"
value={newUser.userId}
onChange={(e)=>setNewUser({...newUser,userId:e.target.value})}
required
/>

<input
type="text"
placeholder="Password"
value={newUser.password}
onChange={(e)=>setNewUser({...newUser,password:e.target.value})}
required
/>

<input
type="email"
placeholder="Email"
value={newUser.email}
onChange={(e)=>setNewUser({...newUser,email:e.target.value})}
required
/>

<div className="form-buttons">

<button type="submit">Add</button>

<button
type="button"
onClick={()=>setShowForm(false)}
>
Cancel
</button>

</div>

</form>

</div>

)}


<style>{`

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:Inter,sans-serif;
}

.users-page{
min-height:100vh;
background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
padding:40px;
color:white;
}

/* HEADER */

.header{
display:flex;
align-items:center;
justify-content:space-between;
margin-bottom:20px;
}

.back-btn{
background:white;
border:none;
padding:8px 12px;
border-radius:6px;
cursor:pointer;
font-weight:500;
}

.add-btn{
background:#ffffff;
color:#5f7c8a;
border:none;
padding:8px 14px;
border-radius:8px;
cursor:pointer;
font-weight:600;
transition:.3s;
}

.add-btn:hover{
transform:scale(1.05);
box-shadow:0 0 10px rgba(255,255,255,.6);
}

.users-page h1{
font-size:36px;
}

.users-page h2{
margin-bottom:25px;
}

/* TABLE */

.table-container{
background:rgba(255,255,255,0.15);
backdrop-filter:blur(12px);
border-radius:15px;
padding:20px;
overflow-y:auto;
max-height:65vh;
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

tbody tr{
border-bottom:1px solid rgba(255,255,255,.2);
transition:.3s;
}

tbody tr:hover{
background:rgba(255,255,255,0.15);
transform:scale(1.01);
}

/* MODAL */

.modal{
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:rgba(0,0,0,.4);
display:flex;
justify-content:center;
align-items:center;
}

.form{
background:white;
color:#333;
padding:30px;
border-radius:12px;
width:300px;
display:flex;
flex-direction:column;
gap:10px;
}

.form input{
padding:8px;
border-radius:5px;
border:1px solid #ccc;
}

.form-buttons{
display:flex;
justify-content:space-between;
margin-top:10px;
}

.form button{
padding:8px;
border:none;
border-radius:5px;
cursor:pointer;
}

`}</style>

</div>

)

}

export default Registeredusers;