// import React, { useState } from "react";
//  import {  useNavigate } from "react-router-dom";


// function Login() {
// let navigate=useNavigate()
//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!data.email || !data.password) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     if (!data.email.includes("@")) {
//       setError("Please enter a valid email.");
//       return;
//     }

//     setError("");
//     alert("Login Successful 🚀");
//   };

//   return (
//     <div className="login-container">
//       {/* Animated Background Blobs */}
//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       <div className="left-panel">
//          <h1>NEXTHIRE.AI</h1>
//         <p>
//           Shaping the next generation of Talent Acquisition with intelligent
//           automation.
//         </p>
//       </div>

//       <div className="right-panel">
//         <div className="login-form" onSubmit={handleSubmit}>
//           <h2>Welcome</h2>
//           <p className="subtitle">Login to your account</p>

//           {error && <div className="error">{error}</div>}

//           <div className="input-group">
//             <input
//               type="email"
//               name="email"
//               placeholder=" "
//               value={data.email}
//               onChange={handleChange}
//               required
//             />
//             <label>Email Address</label>
//           </div>

//           <div className="input-group">
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder=" "
//               value={data.password}
//               onChange={handleChange}
//               required
//             />
//             <label>Password</label>
//             <span
//               className="toggle-password"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? "Hide" : "Show"}
//             </span>
//           </div>

//           <div className="options">
//             <a href="#">Forgot Password?</a>
//           </div>

//           <button onClick={()=>{
//            navigate('/')
//           }} type="submit" className="login-btn">
//             Login
//           </button>

//           <p className="register-text">
//             Don’t have an account? <a onChange={()=>{
//            navigate('/register');
//             }}>Register</a>
//           </p>
        
//         </div>
//       </div>

//       <style>{`
//         * {
//           box-sizing: border-box;
//         }

//         body {
//           margin: 0;
//           font-family: 'Inter', sans-serif;
//         }

//         .login-container {
//           position: relative;
//           display: flex;
//           height: 100vh;
//           background: linear-gradient(135deg, #5f7c8a, #7f9f8b);
//           overflow: hidden;
//         }

//         /* Animated Background Blobs */
//         .blob {
//           position: absolute;
//           border-radius: 50%;
//           filter: blur(80px);
//           opacity: 0.5;
//           animation: float 8s ease-in-out infinite alternate;
//         }

//         .blob1 {
//           width: 400px;
//           height: 400px;
//           background: #ffffff;
//           top: -100px;
//           left: -100px;
//         }

//         .blob2 {
//           width: 350px;
//           height: 350px;
//           background: #dff5f0;
//           bottom: -120px;
//           right: -100px;
//           animation-delay: 2s;
//         }

//         @keyframes float {
//           from { transform: translateY(0px); }
//           to { transform: translateY(40px); }
//         }

//         /* Left Panel Animation */
//         .left-panel {
//           flex: 1;
//           color: white;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           padding: 60px;
//           animation: slideLeft 1s ease forwards;
//         }

//         @keyframes slideLeft {
//           from { opacity: 0; transform: translateX(-50px); }
//           to { opacity: 1; transform: translateX(0); }
//         }

//         .left-panel h1 {
//           font-size: 42px;
//           margin-bottom: 20px;
//         }

//         .left-panel p {
//           max-width: 400px;
//           line-height: 1.6;
//           opacity: 0.9;
//         }

//         /* Right Panel Animation */
//         .right-panel {
//           flex: 1;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           padding: 40px;
//           animation: slideRight 1s ease forwards;
//         }

//         @keyframes slideRight {
//           from { opacity: 0; transform: translateX(50px); }
//           to { opacity: 1; transform: translateX(0); }
//         }

//         .login-form {
//           width: 100%;
//           max-width: 400px;
//           background: rgba(255,255,255,0.15);
//           backdrop-filter: blur(15px);
//           padding: 40px;
//           border-radius: 20px;
//           color: white;
//           box-shadow: 0 10px 40px rgba(0,0,0,0.25);
//           transition: transform 0.3s ease;
//         }

//         .login-form:hover {
//           transform: translateY(-5px);
//         }

//         .input-group {
//           position: relative;
//           margin-bottom: 25px;
//         }

//         .input-group input {
//           width: 100%;
//           padding: 12px 10px;
//           border: none;
//           border-bottom: 2px solid rgba(255,255,255,0.5);
//           background: transparent;
//           color: white;
//           outline: none;
//           transition: border 0.3s;
//         }

//         .input-group input:focus {
//           border-bottom: 2px solid #ffffff;
//           box-shadow: 0 5px 15px rgba(255,255,255,0.3);
//         }

//         .input-group label {
//           position: absolute;
//           top: 12px;
//           left: 10px;
//           font-size: 14px;
//           color: rgba(255,255,255,0.7);
//           transition: 0.3s;
//         }

//         .input-group input:focus + label,
//         .input-group input:not(:placeholder-shown) + label {
//           top: -10px;
//           font-size: 12px;
//           color: #ffffff;
//         }

//         .toggle-password {
//           position: absolute;
//           right: 0;
//           top: 12px;
//           font-size: 12px;
//           cursor: pointer;
//         }

//         .options {
//           display: flex;
//           justify-content: space-between;
//           font-size: 13px;
//           margin-bottom: 20px;
//         }

//         .login-btn {
//           width: 100%;
//           padding: 12px;
//           border-radius: 25px;
//           border: none;
//           background: white;
//           color: #5f7c8a;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .login-btn:hover {
//           background: #ffffff;
//           box-shadow: 0 0 20px rgba(255,255,255,0.7);
//           transform: scale(1.03);
//         }

//         .error {
//           background: rgba(255,0,0,0.2);
//           padding: 8px;
//           margin-bottom: 15px;
//           border-radius: 5px;
//           font-size: 13px;
//         }

//         .register-text {
//           margin-top: 20px;
//           font-size: 13px;
//           text-align: center;
//         }

//         @media(max-width: 900px) {
//           .login-container {
//             flex-direction: column;
//           }

//           .left-panel {
//             text-align: center;
//             padding: 30px;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Login;







// import React, { useState } from "react";

// function Login() {

//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!data.email || !data.password) {
//       setError("Please fill in all fields.");
//       setSuccess("");
//       return;
//     }

//     if (!data.email.includes("@")) {
//       setError("Please enter a valid email.");
//       setSuccess("");
//       return;
//     }

//     setError("");
//     setSuccess("Login Successful 🚀");
//   };

//   return (
//     <div className="login-container">

//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>

//       {/* LEFT PANEL */}
//       <div className="left-panel">
//         <h1>NEXTHIRE.AI</h1>
//         <p>
//           Shaping the next generation of Talent Acquisition with intelligent
//           automation.
//         </p>
//       </div>

//       {/* RIGHT PANEL */}
//       <div className="right-panel">
//         <form className="login-form" onSubmit={handleSubmit}>

//           <h2>Welcome</h2>
//           <p className="subtitle">Login to your account</p>

//           {error && <div className="error">{error}</div>}
//           {success && <div className="success">{success}</div>}

//           <div className="input-group">
//             <input
//               type="email"
//               name="email"
//               placeholder=" "
//               value={data.email}
//               onChange={handleChange}
//             />
//             <label>Email Address</label>
//           </div>

//           <div className="input-group">
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder=" "
//               value={data.password}
//               onChange={handleChange}
//             />
//             <label>Password</label>

//             <span
//               className="toggle-password"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? "Hide" : "Show"}
//             </span>
//           </div>

//           <div className="options">
//             <label>
//               <input type="checkbox" /> Remember me
//             </label>
//             <a href="#">Forgot Password?</a>
//           </div>

//           <button type="submit" className="login-btn">
//             Login
//           </button>

//           <p className="register-text">
//             Don’t have an account? <a href="#">Register</a>
//           </p>

//         </form>
//       </div>

// <style>{`

// *{
// box-sizing:border-box;
// margin:0;
// padding:0;
// font-family: 'Inter', sans-serif;
// }

// .login-container{
// position:relative;
// display:flex;
// height:100vh;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// overflow:hidden;
// }

// /* BLOBS */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(80px);
// opacity:.5;
// animation:float 8s ease-in-out infinite alternate;
// }

// .blob1{
// width:400px;
// height:400px;
// background:white;
// top:-100px;
// left:-100px;
// }

// .blob2{
// width:350px;
// height:350px;
// background:#dff5f0;
// bottom:-120px;
// right:-100px;
// animation-delay:2s;
// }

// @keyframes float{
// from{transform:translateY(0)}
// to{transform:translateY(40px)}
// }

// /* LEFT PANEL */

// .left-panel{
// flex:1;
// color:white;
// display:flex;
// flex-direction:column;
// justify-content:center;
// padding:60px;
// animation:slideLeft 1s ease forwards;
// }

// @keyframes slideLeft{
// from{opacity:0;transform:translateX(-50px)}
// to{opacity:1;transform:translateX(0)}
// }

// .left-panel h1{
// font-size:42px;
// margin-bottom:20px;
// }

// .left-panel p{
// max-width:400px;
// line-height:1.6;
// opacity:.9;
// }

// /* RIGHT PANEL */

// .right-panel{
// flex:1;
// display:flex;
// justify-content:center;
// align-items:center;
// padding:40px;
// animation:slideRight 1s ease forwards;
// }

// @keyframes slideRight{
// from{opacity:0;transform:translateX(50px)}
// to{opacity:1;transform:translateX(0)}
// }

// /* FORM */

// .login-form{
// width:100%;
// max-width:400px;
// background:rgba(255,255,255,.15);
// backdrop-filter:blur(15px);
// padding:40px;
// border-radius:20px;
// color:white;
// box-shadow:0 10px 40px rgba(0,0,0,.25);
// }

// .login-form h2{
// margin-bottom:5px;
// }

// .subtitle{
// font-size:14px;
// margin-bottom:25px;
// opacity:.8;
// }

// /* INPUT */

// .input-group{
// position:relative;
// margin-bottom:25px;
// }

// .input-group input{
// width:100%;
// padding:12px 10px;
// border:none;
// border-bottom:2px solid rgba(255,255,255,.5);
// background:transparent;
// color:white;
// outline:none;
// }

// .input-group label{
// position:absolute;
// top:12px;
// left:10px;
// font-size:14px;
// color:rgba(255,255,255,.7);
// transition:.3s;
// }

// .input-group input:focus + label,
// .input-group input:not(:placeholder-shown) + label{
// top:-10px;
// font-size:12px;
// color:white;
// }

// .toggle-password{
// position:absolute;
// right:0;
// top:12px;
// font-size:12px;
// cursor:pointer;
// }

// /* OPTIONS */

// .options{
// display:flex;
// justify-content:space-between;
// font-size:13px;
// margin-bottom:20px;
// }

// /* BUTTON */

// .login-btn{
// width:100%;
// padding:12px;
// border-radius:25px;
// border:none;
// background:white;
// color:#5f7c8a;
// font-weight:600;
// cursor:pointer;
// transition:.3s;
// }

// .login-btn:hover{
// box-shadow:0 0 20px rgba(255,255,255,.7);
// transform:scale(1.03);
// }

// /* ALERTS */

// .error{
// background:rgba(255,0,0,.2);
// padding:8px;
// margin-bottom:15px;
// border-radius:5px;
// font-size:13px;
// }

// .success{
// background:rgba(0,255,120,.2);
// padding:8px;
// margin-bottom:15px;
// border-radius:5px;
// font-size:13px;
// }

// /* REGISTER */

// .register-text{
// margin-top:20px;
// font-size:13px;
// text-align:center;
// }

// @media(max-width:900px){

// .login-container{
// flex-direction:column;
// }

// .left-panel{
// text-align:center;
// padding:30px;
// }

// }

// `}</style>

//     </div>
//   );
// }

// export default Login;







// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {

//   const navigate = useNavigate();

//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!data.email || !data.password) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     if (!data.email.includes("@")) {
//       setError("Please enter a valid email.");
//       return;
//     }

//     setError("");

//     alert("Login Successful 🚀");

//     // navigate AFTER validation success
//     navigate("/");
//   };

//   return (

//     <div className="login-container">

//       {/* Animated Background Blobs */}

//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>


//       {/* LEFT PANEL */}

//       <div className="left-panel">

//         <h1>NEXTHIRE.AI</h1>

//         <p>
//           Shaping the next generation of Talent Acquisition with intelligent
//           automation.
//         </p>

//       </div>


//       {/* RIGHT PANEL */}

//       <div className="right-panel">

//         {/* IMPORTANT: form tag added */}

//         <form className="login-form" onSubmit={handleSubmit}>

//           <h2>Welcome</h2>

//           <p className="subtitle">
//             Login to your account
//           </p>

//           {error && <div className="error">{error}</div>}


//           {/* EMAIL */}

//           <div className="input-group">

//             <input
//               type="email"
//               name="email"
//               placeholder=" "
//               value={data.email}
//               onChange={handleChange}
//               required
//             />

//             <label>Email Address</label>

//           </div>


//           {/* PASSWORD */}

//           <div className="input-group">

//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder=" "
//               value={data.password}
//               onChange={handleChange}
//               required
//             />

//             <label>Password</label>

//             <span
//               className="toggle-password"
//               onClick={() =>
//                 setShowPassword(!showPassword)
//               }
//             >
//               {showPassword ? "Hide" : "Show"}
//             </span>

//           </div>


//           {/* FORGOT PASSWORD */}

//           <div className="options">

//             <span
//               style={{ cursor: "pointer" }}
//               onClick={() =>
//                 navigate("/forgot-password")
//               }
//             >
//               Forgot Password?
//             </span>

//           </div>


//           {/* LOGIN BUTTON */}

//           <button
//             type="submit"
//             className="login-btn"
//           >
//             Login
//           </button>


//           {/* REGISTER LINK */}

//           <p className="register-text">

//             Don’t have an account?

//             <span
//               style={{
//                 cursor: "pointer",
//                 marginLeft: "5px",
//                 textDecoration: "underline"
//               }}
//               onClick={() =>
//                 navigate("/register")
//               }
//             >
//               Register
//             </span>

//           </p>

//         </form>

//       </div>


//       {/* ================= CSS ================= */}

//       <style>{`

// * {
// box-sizing:border-box;
// }

// body {
// margin:0;
// font-family:'Inter',sans-serif;
// }

// .login-container{
// position:relative;
// display:flex;
// height:100vh;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// overflow:hidden;
// }


// /* BLOBS */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(80px);
// opacity:.5;
// animation:float 8s ease-in-out infinite alternate;
// }

// .blob1{
// width:400px;
// height:400px;
// background:#ffffff;
// top:-100px;
// left:-100px;
// }

// .blob2{
// width:350px;
// height:350px;
// background:#dff5f0;
// bottom:-120px;
// right:-100px;
// animation-delay:2s;
// }

// @keyframes float{
// from{transform:translateY(0px);}
// to{transform:translateY(40px);}
// }


// /* LEFT PANEL */

// .left-panel{
// flex:1;
// color:white;
// display:flex;
// flex-direction:column;
// justify-content:center;
// padding:60px;
// animation:slideLeft 1s ease forwards;
// }

// @keyframes slideLeft{
// from{opacity:0;transform:translateX(-50px);}
// to{opacity:1;transform:translateX(0);}
// }

// .left-panel h1{
// font-size:42px;
// margin-bottom:20px;
// }

// .left-panel p{
// max-width:400px;
// line-height:1.6;
// opacity:.9;
// }


// /* RIGHT PANEL */

// .right-panel{
// flex:1;
// display:flex;
// justify-content:center;
// align-items:center;
// padding:40px;
// animation:slideRight 1s ease forwards;
// }

// @keyframes slideRight{
// from{opacity:0;transform:translateX(50px);}
// to{opacity:1;transform:translateX(0);}
// }


// /* FORM */

// .login-form{
// width:100%;
// max-width:400px;
// background:rgba(255,255,255,.15);
// backdrop-filter:blur(15px);
// padding:40px;
// border-radius:20px;
// color:white;
// box-shadow:0 10px 40px rgba(0,0,0,.25);
// transition:.3s;
// }

// .login-form:hover{
// transform:translateY(-5px);
// }


// /* INPUT */

// .input-group{
// position:relative;
// margin-bottom:25px;
// }

// .input-group input{
// width:100%;
// padding:12px 10px;
// border:none;
// border-bottom:2px solid rgba(255,255,255,.5);
// background:transparent;
// color:white;
// outline:none;
// transition:.3s;
// }

// .input-group input:focus{
// border-bottom:2px solid #fff;
// box-shadow:0 5px 15px rgba(255,255,255,.3);
// }

// .input-group label{
// position:absolute;
// top:12px;
// left:10px;
// font-size:14px;
// color:rgba(255,255,255,.7);
// transition:.3s;
// }

// .input-group input:focus+label,
// .input-group input:not(:placeholder-shown)+label{
// top:-10px;
// font-size:12px;
// color:#fff;
// }


// .toggle-password{
// position:absolute;
// right:0;
// top:12px;
// font-size:12px;
// cursor:pointer;
// }


// /* OPTIONS */

// .options{
// display:flex;
// justify-content:flex-end;
// font-size:13px;
// margin-bottom:20px;
// }


// /* BUTTON */

// .login-btn{
// width:100%;
// padding:12px;
// border-radius:25px;
// border:none;
// background:white;
// color:#5f7c8a;
// font-weight:600;
// cursor:pointer;
// transition:.3s;
// }

// .login-btn:hover{
// box-shadow:0 0 20px rgba(255,255,255,.7);
// transform:scale(1.03);
// }


// /* ERROR */

// .error{
// background:rgba(255,0,0,.2);
// padding:8px;
// margin-bottom:15px;
// border-radius:5px;
// font-size:13px;
// }


// /* REGISTER */

// .register-text{
// margin-top:20px;
// font-size:13px;
// text-align:center;
// }


// /* RESPONSIVE */

// @media(max-width:900px){

// .login-container{
// flex-direction:column;
// }

// .left-panel{
// text-align:center;
// padding:30px;
// }

// }

// `}</style>

//     </div>
//   );
// }

// export default Login;



// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {

//   const navigate = useNavigate();

//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e) => {
//     setData({
//       ...data,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {

//     e.preventDefault();

//     if (!data.email || !data.password) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     if (!data.email.includes("@")) {
//       setError("Please enter a valid email.");
//       return;
//     }

//     setError("");

//     alert("Login Successful 🚀");

//     // Redirect AFTER successful validation
//     navigate("/");
//   };

//   return (

//     <div className="login-container">

//       {/* Background Blobs */}

//       <div className="blob blob1"></div>
//       <div className="blob blob2"></div>


//       {/* LEFT PANEL */}

//       <div className="left-panel">

//         <h1>NEXTHIRE.AI</h1>

//         <p>
//           Shaping the next generation of Talent Acquisition with intelligent
//           automation.
//         </p>

//       </div>


//       {/* RIGHT PANEL */}

//       <div className="right-panel">

//         <form className="login-form" onSubmit={handleSubmit}>

//           <h2>Welcome</h2>

//           <p className="subtitle">
//             Login to your account
//           </p>

//           {error && <div className="error">{error}</div>}


//           {/* EMAIL */}

//           <div className="input-group">

//             <input
//               type="email"
//               name="email"
//               placeholder=" "
//               value={data.email}
//               onChange={handleChange}
//               required
//             />

//             <label>Email Address</label>

//           </div>


//           {/* PASSWORD */}

//           <div className="input-group">

//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder=" "
//               value={data.password}
//               onChange={handleChange}
//               required
//             />

//             <label>Password</label>

//             <span
//               className="toggle-password"
//               onClick={() =>
//                 setShowPassword(!showPassword)
//               }
//             >
//               {showPassword ? "Hide" : "Show"}
//             </span>

//           </div>


//           {/* FORGOT PASSWORD */}

//           <div className="options">

//             <span
//               style={{ cursor: "pointer" }}
//               onClick={() => navigate("/forgot-password")}
//             >
//               Forgot Password?
//             </span>

//           </div>


//           {/* LOGIN BUTTON */}

//           <button
//             type="submit"
//             className="login-btn"
//           >
//             Login
//           </button>


//           {/* REGISTER LINK */}

//           <p className="register-text">

//             Don’t have an account?

//             <span
//               style={{
//                 cursor: "pointer",
//                 marginLeft: "5px",
//                 textDecoration: "underline"
//               }}
//               onClick={() => navigate("/register")}
//             >
//               Register
//             </span>

//           </p>

//         </form>

//       </div>


//       {/* CSS */}

//       <style>{`

// *{
// box-sizing:border-box;
// }

// body{
// margin:0;
// font-family:'Inter',sans-serif;
// }

// .login-container{
// position:relative;
// display:flex;
// height:100vh;
// background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
// overflow:hidden;
// }


// /* BLOBS */

// .blob{
// position:absolute;
// border-radius:50%;
// filter:blur(80px);
// opacity:.5;
// animation:float 8s ease-in-out infinite alternate;
// }

// .blob1{
// width:400px;
// height:400px;
// background:#ffffff;
// top:-100px;
// left:-100px;
// }

// .blob2{
// width:350px;
// height:350px;
// background:#dff5f0;
// bottom:-120px;
// right:-100px;
// animation-delay:2s;
// }

// @keyframes float{
// from{transform:translateY(0px);}
// to{transform:translateY(40px);}
// }


// /* LEFT PANEL */

// .left-panel{
// flex:1;
// color:white;
// display:flex;
// flex-direction:column;
// justify-content:center;
// padding:60px;
// animation:slideLeft 1s ease forwards;
// }

// @keyframes slideLeft{
// from{opacity:0;transform:translateX(-50px);}
// to{opacity:1;transform:translateX(0);}
// }

// .left-panel h1{
// font-size:42px;
// margin-bottom:20px;
// }

// .left-panel p{
// max-width:400px;
// line-height:1.6;
// opacity:.9;
// }


// /* RIGHT PANEL */

// .right-panel{
// flex:1;
// display:flex;
// justify-content:center;
// align-items:center;
// padding:40px;
// animation:slideRight 1s ease forwards;
// }

// @keyframes slideRight{
// from{opacity:0;transform:translateX(50px);}
// to{opacity:1;transform:translateX(0);}
// }


// /* FORM */

// .login-form{
// width:100%;
// max-width:400px;
// background:rgba(255,255,255,.15);
// backdrop-filter:blur(15px);
// padding:40px;
// border-radius:20px;
// color:white;
// box-shadow:0 10px 40px rgba(0,0,0,.25);
// transition:.3s;
// }

// .login-form:hover{
// transform:translateY(-5px);
// }


// /* INPUT */

// .input-group{
// position:relative;
// margin-bottom:25px;
// }

// .input-group input{
// width:100%;
// padding:12px 10px;
// border:none;
// border-bottom:2px solid rgba(255,255,255,.5);
// background:transparent;
// color:white;
// outline:none;
// transition:.3s;
// }

// .input-group input:focus{
// border-bottom:2px solid #fff;
// box-shadow:0 5px 15px rgba(255,255,255,.3);
// }

// .input-group label{
// position:absolute;
// top:12px;
// left:10px;
// font-size:14px;
// color:rgba(255,255,255,.7);
// transition:.3s;
// }

// .input-group input:focus+label,
// .input-group input:not(:placeholder-shown)+label{
// top:-10px;
// font-size:12px;
// color:#fff;
// }


// /* PASSWORD TOGGLE */

// .toggle-password{
// position:absolute;
// right:0;
// top:12px;
// font-size:12px;
// cursor:pointer;
// }


// /* OPTIONS */

// .options{
// display:flex;
// justify-content:flex-end;
// font-size:13px;
// margin-bottom:20px;
// }


// /* BUTTON */

// .login-btn{
// width:100%;
// padding:12px;
// border-radius:25px;
// border:none;
// background:white;
// color:#5f7c8a;
// font-weight:600;
// cursor:pointer;
// transition:.3s;
// }

// .login-btn:hover{
// box-shadow:0 0 20px rgba(255,255,255,.7);
// transform:scale(1.03);
// }


// /* ERROR */

// .error{
// background:rgba(255,0,0,.2);
// padding:8px;
// margin-bottom:15px;
// border-radius:5px;
// font-size:13px;
// }


// /* REGISTER */

// .register-text{
// margin-top:20px;
// font-size:13px;
// text-align:center;
// }


// /* RESPONSIVE */

// @media(max-width:900px){

// .login-container{
// flex-direction:column;
// }

// .left-panel{
// text-align:center;
// padding:30px;
// }

// }

// `}</style>

//     </div>
//   );
// }

// export default Login;




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // INPUT CHANGE HANDLER

  const handleChange = (e) => {

    setData({
      ...data,
      [e.target.name]: e.target.value
    });

  };


  // LOGIN SUBMIT HANDLER

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!data.email || !data.password) {

      setError("Please fill in all fields.");
      return;

    }

    if (!data.email.includes("@")) {

      setError("Please enter a valid email.");
      return;

    }

    setError("");

    alert("Login Successful 🚀");

    // redirect to HOME page after login success
    navigate("/");

  };


  return (

    <div className="login-container">

      {/* BACKGROUND BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* LEFT PANEL */}

      <div className="left-panel">

        <h1>NEXTHIRE.AI</h1>

        <p>

          Shaping the next generation of Talent Acquisition
          with intelligent automation.

        </p>

      </div>


      {/* RIGHT PANEL */}

      <div className="right-panel">

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <h2>Welcome</h2>

          <p className="subtitle">

            Login to your account

          </p>


          {error &&

            <div className="error">

              {error}

            </div>

          }


          {/* EMAIL FIELD */}

          <div className="input-group">

            <input
              type="email"
              name="email"
              placeholder=" "
              value={data.email}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>

          </div>


          {/* PASSWORD FIELD */}

          <div className="input-group">

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder=" "
              value={data.password}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <span
              className="toggle-password"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >

              {showPassword ? "Hide" : "Show"}

            </span>

          </div>


          {/* FORGOT PASSWORD ROUTE */}

          <div className="options">

            <span
              style={{ cursor: "pointer" }}
              onClick={() =>
                navigate("/forgot-password")
              }
            >

              Forgot Password?

            </span>

          </div>


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="login-btn"
          >

            Login

          </button>


          {/* REGISTER NAVIGATION */}

        
          <p className="login-text">
            Already have an account? 
            <Link to="/register">Register</Link>
          </p>

        </form>

      </div>


      {/* CSS (UNCHANGED ANIMATION + GRADIENT) */}

      <style>{`

* {
box-sizing:border-box;
}

body {
margin:0;
font-family:'Inter',sans-serif;
}

.login-container{
position:relative;
display:flex;
height:100vh;
background:linear-gradient(135deg,#5f7c8a,#7f9f8b);
overflow:hidden;
}

/* BLOBS */

.blob{
position:absolute;
border-radius:50%;
filter:blur(80px);
opacity:.5;
animation:float 8s ease-in-out infinite alternate;
}

.blob1{
width:400px;
height:400px;
background:#ffffff;
top:-100px;
left:-100px;
}

.blob2{
width:350px;
height:350px;
background:#dff5f0;
bottom:-120px;
right:-100px;
animation-delay:2s;
}

@keyframes float{
from{transform:translateY(0px);}
to{transform:translateY(40px);}
}

/* LEFT PANEL */

.left-panel{
flex:1;
color:white;
display:flex;
flex-direction:column;
justify-content:center;
padding:60px;
animation:slideLeft 1s ease forwards;
}

@keyframes slideLeft{
from{opacity:0;transform:translateX(-50px);}
to{opacity:1;transform:translateX(0);}
}

.left-panel h1{
font-size:42px;
margin-bottom:20px;
}

.left-panel p{
max-width:400px;
line-height:1.6;
opacity:.9;
}

/* RIGHT PANEL */

.right-panel{
flex:1;
display:flex;
justify-content:center;
align-items:center;
padding:40px;
animation:slideRight 1s ease forwards;
}

@keyframes slideRight{
from{opacity:0;transform:translateX(50px);}
to{opacity:1;transform:translateX(0);}
}

/* FORM */

.login-form{
width:100%;
max-width:400px;
background:rgba(255,255,255,.15);
backdrop-filter:blur(15px);
padding:40px;
border-radius:20px;
color:white;
box-shadow:0 10px 40px rgba(0,0,0,.25);
transition:.3s;
}

.login-form:hover{
transform:translateY(-5px);
}

/* INPUT */

.input-group{
position:relative;
margin-bottom:25px;
}

.input-group input{
width:100%;
padding:12px 10px;
border:none;
border-bottom:2px solid rgba(255,255,255,.5);
background:transparent;
color:white;
outline:none;
transition:.3s;
}

.input-group input:focus{
border-bottom:2px solid #fff;
box-shadow:0 5px 15px rgba(255,255,255,.3);
}

.input-group label{
position:absolute;
top:12px;
left:10px;
font-size:14px;
color:rgba(255,255,255,.7);
transition:.3s;
}

.input-group input:focus+label,
.input-group input:not(:placeholder-shown)+label{
top:-10px;
font-size:12px;
color:#fff;
}

.toggle-password{
position:absolute;
right:0;
top:12px;
font-size:12px;
cursor:pointer;
}

/* OPTIONS */

.options{
display:flex;
justify-content:flex-end;
font-size:13px;
margin-bottom:20px;
}

/* BUTTON */

.login-btn{
width:100%;
padding:12px;
border-radius:25px;
border:none;
background:white;
color:#5f7c8a;
font-weight:600;
cursor:pointer;
transition:.3s;
}

.login-btn:hover{
box-shadow:0 0 20px rgba(255,255,255,.7);
transform:scale(1.03);
}

/* ERROR */

.error{
background:rgba(255,0,0,.2);
padding:8px;
margin-bottom:15px;
border-radius:5px;
font-size:13px;
}

/* REGISTER */

.register-text{
margin-top:20px;
font-size:13px;
text-align:center;
}

/* RESPONSIVE */

@media(max-width:900px){

.login-container{
flex-direction:column;
}

.left-panel{
text-align:center;
padding:30px;
}

}

`}</style>

    </div>
  );
}

export default Login;