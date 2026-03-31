// import React from "react";

// function Login2() {
//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <div style={styles.iconCircle}>
//           <span style={styles.userIcon}>👤</span>
//         </div>

//         <h2 style={styles.title}>CUSTOMER LOGIN</h2>

//         <div style={styles.inputGroup}>
//           <span style={styles.icon}>✉</span>
//           <input
//             type="email"
//             placeholder="Email ID"
//             style={styles.input}
//           />
//         </div>

//         <div style={styles.inputGroup}>
//           <span style={styles.icon}>🔒</span>
//           <input
//             type="password"
//             placeholder="Password"
//             style={styles.input}
//           />
//         </div>

//         <div style={styles.optionsRow}>
//           <label style={styles.remember}>
//             <input type="checkbox" style={{ marginRight: "6px" }} />
//             Remember me
//           </label>
//           <span style={styles.forgot}>Forgot Password?</span>
//         </div>

//         <button style={styles.button}>LOGIN</button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background: "linear-gradient(135deg, #6ea0d6, #0f3d75)",
//     fontFamily: "'Segoe UI', sans-serif",
//   },
//   card: {
//     width: "350px",
//     textAlign: "center",
//     color: "#ffffff",
//   },
//   iconCircle: {
//     width: "70px",
//     height: "70px",
//     borderRadius: "50%",
//     backgroundColor: "#0f3d75",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     margin: "0 auto 15px auto",
//   },
//   userIcon: {
//     fontSize: "30px",
//     color: "#ffffff",
//   },
//   title: {
//     fontSize: "16px",
//     letterSpacing: "2px",
//     fontWeight: "400",
//     marginBottom: "30px",
//   },
//   inputGroup: {
//     display: "flex",
//     alignItems: "center",
//     borderBottom: "1px solid rgba(255,255,255,0.7)",
//     marginBottom: "25px",
//     paddingBottom: "8px",
//   },
//   icon: {
//     marginRight: "10px",
//     fontSize: "14px",
//   },
//   input: {
//     flex: 1,
//     background: "transparent",
//     border: "none",
//     outline: "none",
//     color: "#ffffff",
//     fontSize: "14px",
//   },
//   optionsRow: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     fontSize: "12px",
//     marginBottom: "25px",
//   },
//   remember: {
//     display: "flex",
//     alignItems: "center",
//   },
//   forgot: {
//     cursor: "pointer",
//   },
//   button: {
//     width: "100%",
//     padding: "12px",
//     backgroundColor: "#0b2f5b",
//     border: "none",
//     color: "#ffffff",
//     fontSize: "14px",
//     letterSpacing: "1px",
//     cursor: "pointer",
//     borderRadius: "2px",
//   },
// };

// export default Login2;






import React from "react";

function Login2() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          background: linear-gradient(135deg, #0b1e5b, #0a2a8a);
        }

        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0b1e5b, #0a2a8a);
          color: #ffffff;
        }

        .login-wrapper {
          width: 900px;
          height: 500px;
          display: flex;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
          background: rgba(255,255,255,0.05);
        }

        .left-section {
          flex: 1;
          background: linear-gradient(135deg, #0c1f66, #081a4b);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
        }

        .left-section h1 {
          font-size: 42px;
          font-weight: 600;
          color: #ffffff;
        }

        .right-section {
          flex: 1;
          background: #0e2a78;
          padding: 50px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .right-section h2 {
          font-size: 24px;
          margin-bottom: 10px;
        }

        .right-section p {
          font-size: 12px;
          color: #cbd5ff;
          margin-bottom: 30px;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group input {
          width: 100%;
          padding: 12px 15px;
          border-radius: 5px;
          border: 1px solid rgba(255,255,255,0.3);
          background: transparent;
          color: #ffffff;
          font-size: 14px;
          outline: none;
        }

        .input-group input::placeholder {
          color: #cbd5ff;
        }

        .checkbox {
          display: flex;
          align-items: center;
          font-size: 12px;
          margin-bottom: 20px;
        }

        .checkbox input {
          margin-right: 8px;
        }

        .btn {
          padding: 12px;
          background: #2f6bff;
          border: none;
          border-radius: 5px;
          color: #ffffff;
          font-size: 14px;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .btn:hover {
          background: #1f4ed8;
        }

        @media (max-width: 768px) {
          .login-wrapper {
            flex-direction: column;
            width: 95%;
            height: auto;
          }

          .left-section {
            padding: 30px;
          }
        }
      `}</style>

      <div className="container">
        <div className="login-wrapper">
          <div className="left-section">
            <h1>Welcome back . . .</h1>
          </div>

          <div className="right-section">
            <h2>Create your account</h2>
            <p>It's just few minutes and free!</p>

            <div className="input-group">
              <input type="text" placeholder="Username" />
            </div>

            <div className="input-group">
              <input type="email" placeholder="Email" />
            </div>

            <div className="input-group">
              <input type="password" placeholder="Password" />
            </div>

            <div className="checkbox">
              <input type="checkbox" />
              <label>I agree with terms and conditions</label>
            </div>

            <button className="btn">Create my account</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login2;