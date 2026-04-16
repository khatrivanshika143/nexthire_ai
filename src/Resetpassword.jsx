import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Resetpassword() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!email) {
      setError("Please enter your email address");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter a valid email address");
      return;
    }

    setError("");

    alert("Password reset link sent to your email 📩");

    navigate("/login");

  };

  return (

    <div className="login-container">

      {/* BACKGROUND BLOBS */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>


      {/* LEFT PANEL */}

      <div className="left-panel">

        <h1>Reset Password Form</h1>

        <p>

          Enter your registered email address and we’ll
          send you a password reset link.

        </p>

      </div>


      {/* RIGHT PANEL */}

      <div className="right-panel">

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <h2>Forgot Password</h2>

          <p className="subtitle">

            Reset your password securely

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
              placeholder=" "
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

            <label>Your email address</label>

          </div>


          {/* RESET BUTTON */}

          <button
            type="submit"
            className="login-btn"
          >

            Reset my Password

          </button>


          {/* BACK TO LOGIN */}

          <p className="register-text">

            Remember your password?

            <span
              style={{
                cursor: "pointer",
                marginLeft: "5px",
                textDecoration: "underline"
              }}
              onClick={() =>
                navigate("/login")
              }
            >

              Login

            </span>

          </p>

        </form>

      </div>


      {/* CSS */}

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

/* FOOTER TEXT */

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

export default Resetpassword;










