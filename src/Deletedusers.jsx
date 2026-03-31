// import React, { useState, useEffect } from "react";

// function Deletedusers() {

// const firstNames = [
// "Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul",
// "Karan","Neha","Priya","Ananya","Sneha","Pooja","Aditi","Riya"
// ];

// const lastNames = [
// "Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
// ];


// /* Generate Random Users */

// const generateUsers = () => {

// let users = [];

// for(let i=1;i<=200;i++){

// let name =
// firstNames[Math.floor(Math.random()*firstNames.length)]+" "+
// lastNames[Math.floor(Math.random()*lastNames.length)];

// let phone = "9"+Math.floor(100000000 + Math.random()*900000000);

// let userId = "NH"+(1000+i);

// users.push({
// id:i,
// name,
// phone,
// userId
// });

// }

// return users;

// };

// const [users,setUsers] = useState([]);
// const [deletedUsers,setDeletedUsers] = useState([]);

// useEffect(()=>{
// setUsers(generateUsers());
// },[]);


// /* DELETE USER */

// const handleDelete = (user) => {

// setUsers(users.filter(u => u.id !== user.id));

// setDeletedUsers([...deletedUsers,user]);

// };

// return(

// <div className="page">

// <h1>NEXTHIRE.AI</h1>
// <h2>Registered Users</h2>

// <div className="table-container">

// <table>

// <thead>
// <tr>
// <th>S.No</th>
// <th>Name</th>
// <th>Phone</th>
// <th>User ID</th>
// <th>Action</th>
// </tr>
// </thead>

// <tbody>

// {users.map((user,index)=>(
// <tr key={user.id}>

// <td>{index+1}</td>
// <td>{user.name}</td>
// <td>{user.phone}</td>
// <td>{user.userId}</td>

// <td>
// <button
// className="delete-btn"
// onClick={()=>handleDelete(user)}
// >
// Delete
// </button>
// </td>

// </tr>
// ))}

// </tbody>

// </table>

// </div>


// {/* DELETED USERS SECTION */}

// <h2 style={{marginTop:"40px"}}>Deleted Users</h2>

// <div className="table-container">

// <table>

// <thead>
// <tr>
// <th>S.No</th>
// <th>Name</th>
// <th>Phone</th>
// <th>User ID</th>
// </tr>
// </thead>

// <tbody>

// {deletedUsers.map((user,index)=>(
// <tr key={user.id}>

// <td>{index+1}</td>
// <td>{user.name}</td>
// <td>{user.phone}</td>
// <td>{user.userId}</td>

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

// .page{
// min-height:100vh;
// background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
// padding:40px;
// color:white;
// }

// .page h1{
// font-size:40px;
// margin-bottom:10px;
// }

// .page h2{
// margin-bottom:20px;
// }

// /* TABLE */

// .table-container{
// background:rgba(255,255,255,0.15);
// backdrop-filter:blur(12px);
// border-radius:15px;
// padding:20px;
// max-height:350px;
// overflow-y:auto;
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
// }

// tbody tr{
// border-bottom:1px solid rgba(255,255,255,.2);
// transition:.3s;
// }

// tbody tr:hover{
// background:rgba(255,255,255,0.15);
// transform:scale(1.01);
// }

// /* DELETE BUTTON */

// .delete-btn{
// background:#ff4d4d;
// border:none;
// color:white;
// padding:6px 12px;
// border-radius:6px;
// cursor:pointer;
// transition:.3s;
// }

// .delete-btn:hover{
// transform:scale(1.1);
// box-shadow:0 0 10px rgba(255,0,0,.6);
// }

// `}</style>

// </div>

// );

// }

// export default Deletedusers;




import React, { useState, useEffect } from "react";

function DeletedUsers() {

const firstNames = [
"Aarav","Vihaan","Arjun","Aditya","Kabir","Ishaan","Rohan","Rahul",
"Karan","Neha","Priya","Ananya","Sneha","Pooja","Aditi","Riya"
];

const lastNames = [
"Sharma","Verma","Patel","Gupta","Kumar","Singh","Reddy","Kapoor","Joshi","Mehta"
];


/* Generate Random Users */

const generateUsers = () => {

let users = [];

for(let i=1;i<=200;i++){

let name =
firstNames[Math.floor(Math.random()*firstNames.length)]+" "+
lastNames[Math.floor(Math.random()*lastNames.length)];

let phone = "9"+Math.floor(100000000 + Math.random()*900000000);

let userId = "NH"+(1000+i);

users.push({
id:i,
name,
phone,
userId
});

}

return users;

};

const [users,setUsers] = useState([]);
const [deletedUsers,setDeletedUsers] = useState([]);

useEffect(()=>{
setUsers(generateUsers());
},[]);


/* DELETE USER */

const handleDelete = (user) => {

const confirmDelete = window.confirm(
`Delete user ${user.name}?`
);

if(!confirmDelete) return;

setUsers(prev => prev.filter(u => u.id !== user.id));

setDeletedUsers(prev => [...prev,user]);

};


/* RESTORE USER */

const restoreUser = (user) => {

setDeletedUsers(prev => prev.filter(u => u.id !== user.id));

setUsers(prev => [...prev,user]);

};


return(

<div className="page">

<h1>NEXTHIRE.AI</h1>

<h2>Registered Users</h2>

<div className="table-container">

<table>

<thead>
<tr>
<th>S.No</th>
<th>Name</th>
<th>Phone</th>
<th>User ID</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{users.map((user,index)=>(
<tr key={user.id}>

<td>{index+1}</td>
<td>{user.name}</td>
<td>{user.phone}</td>
<td>{user.userId}</td>

<td>

<button
className="delete-btn"
onClick={()=>handleDelete(user)}
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>


{/* DELETED USERS SECTION */}

<h2 style={{marginTop:"40px"}}>Deleted Users</h2>

<div className="table-container">

<table>

<thead>
<tr>
<th>S.No</th>
<th>Deleted User Name</th>
<th>Phone</th>
<th>User ID</th>
<th>Restore</th>
</tr>
</thead>

<tbody>

{deletedUsers.map((user,index)=>(
<tr key={user.id}>

<td>{index+1}</td>
<td>{user.name}</td>
<td>{user.phone}</td>
<td>{user.userId}</td>

<td>

<button
className="restore-btn"
onClick={()=>restoreUser(user)}
>
Restore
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

.page{
min-height:100vh;
background:linear-gradient(135deg,#6c858a,#7f9f8b,#9bb6a5);
padding:40px;
color:white;
}

.page h1{
font-size:40px;
margin-bottom:10px;
}

.page h2{
margin-bottom:20px;
}

/* TABLE */

.table-container{
background:rgba(255,255,255,0.15);
backdrop-filter:blur(12px);
border-radius:15px;
padding:20px;
max-height:350px;
overflow-y:auto;
box-shadow:0 10px 30px rgba(0,0,0,.25);
margin-bottom:20px;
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
}

tbody tr{
border-bottom:1px solid rgba(255,255,255,.2);
transition:.3s;
}

tbody tr:hover{
background:rgba(255,255,255,0.15);
transform:scale(1.01);
}


/* DELETE BUTTON */

.delete-btn{
background:#ff4d4d;
border:none;
color:white;
padding:6px 12px;
border-radius:6px;
cursor:pointer;
transition:.3s;
}

.delete-btn:hover{
transform:scale(1.1);
box-shadow:0 0 10px rgba(255,0,0,.6);
}


/* RESTORE BUTTON */

.restore-btn{
background:#2ecc71;
border:none;
color:white;
padding:6px 12px;
border-radius:6px;
cursor:pointer;
transition:.3s;
}

.restore-btn:hover{
transform:scale(1.1);
box-shadow:0 0 10px rgba(46,204,113,.8);
}

`}</style>

</div>

);

}

export default DeletedUsers;