// import React, { useState } from "react";

// const steps = [
//   "Contacts",
//   "Experience",
//   "Education",
//   "Skills",
//   "Summary",
//   "Finalize",
// ];

// function Studentresume() {
//   const [step, setStep] = useState(0);

//   const nextStep = () => {
//     if (step < steps.length - 1) setStep(step + 1);
//   };

//   const prevStep = () => {
//     if (step > 0) setStep(step - 1);
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.container}>
//         {/* STEP HEADER */}
//         <div style={styles.stepBar}>
//           {steps.map((s, i) => (
//             <div key={i} style={styles.stepItem}>
//               <div
//                 style={{
//                   ...styles.circle,
//                   background: i <= step ? "#2a9d8f" : "#ccc",
//                 }}
//               />
//               <p
//                 style={{
//                   ...styles.stepText,
//                   color: i === step ? "#2a9d8f" : "#aaa",
//                 }}
//               >
//                 {s}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* FORM CARD */}
//         <div style={styles.card}>
//           {step === 0 && <ContactStep />}
//           {step === 1 && <ExperienceStep />}
//           {step === 2 && <EducationStep />}
//           {step === 3 && <SkillsStep />}
//           {step === 4 && <SummaryStep />}
//           {step === 5 && <FinalizeStep />}

//           {/* NAVIGATION */}
//           <div style={styles.nav}>
//             {step > 0 && (
//               <button style={styles.backBtn} onClick={prevStep}>
//                 Back
//               </button>
//             )}
//             <button style={styles.nextBtn} onClick={nextStep}>
//               {step === steps.length - 1 ? "Finish" : "Next"}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= STEPS ================= */

// const ContactStep = () => (
//   <>
//     <h2>Contacts</h2>
//     <p style={styles.desc}>
//       Add your contact details to reach recruiters easily.
//     </p>

//     <div style={styles.grid}>
//       <input style={styles.input} placeholder="First Name" />
//       <input style={styles.input} placeholder="Last Name" />
//       <input style={styles.input} placeholder="Phone (+91)" />
//       <input style={styles.input} placeholder="Email" />
//     </div>

//     <input style={styles.inputFull} placeholder="Desired Job Title" />

//     {/* PHOTO UPLOAD */}
//     <div style={styles.uploadBox}>
//       <input type="file" />
//       <span>Upload Photo</span>
//     </div>
//   </>
// );

// const ExperienceStep = () => (
//   <>
//     <h2>Experience</h2>
//     <input style={styles.inputFull} placeholder="Company Name" />
//     <input style={styles.inputFull} placeholder="Role" />
//     <textarea style={styles.textarea} placeholder="Description" />
//   </>
// );

// const EducationStep = () => (
//   <>
//     <h2>Education</h2>
//     <input style={styles.inputFull} placeholder="College Name" />
//     <input style={styles.inputFull} placeholder="Degree" />
//     <input style={styles.inputFull} placeholder="Year" />
//   </>
// );

// const SkillsStep = () => (
//   <>
//     <h2>Skills</h2>
//     <input style={styles.inputFull} placeholder="Your Skills" />
//   </>
// );

// const SummaryStep = () => (
//   <>
//     <h2>Summary</h2>
//     <textarea style={styles.textarea} placeholder="Career Summary" />
//   </>
// );

// const FinalizeStep = () => (
//   <>
//     <h2>Finalize</h2>
//     <p>Review your details and generate resume.</p>
//   </>
// );

// /* ================= STYLES ================= */

// const styles = {
//   page: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background:
//       "linear-gradient(135deg, #7fa6b1, #6c8f8a, #8aa89e)",
//     fontFamily: "Segoe UI, sans-serif",
//   },

//   container: {
//     width: "900px",
//   },

//   /* STEP BAR */
//   stepBar: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "20px",
//   },

//   stepItem: {
//     textAlign: "center",
//     flex: 1,
//   },

//   circle: {
//     width: "12px",
//     height: "12px",
//     borderRadius: "50%",
//     margin: "0 auto",
//   },

//   stepText: {
//     fontSize: "12px",
//     marginTop: "5px",
//   },

//   /* CARD */
//   card: {
//     background: "rgba(255,255,255,0.15)",
//     backdropFilter: "blur(15px)",
//     padding: "30px",
//     borderRadius: "20px",
//     color: "#fff",
//   },

//   desc: {
//     fontSize: "14px",
//     marginBottom: "20px",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: "15px",
//   },

//   input: {
//     padding: "12px",
//     borderRadius: "10px",
//     border: "none",
//     background: "rgba(255,255,255,0.85)",
//     outline: "none",
//   },

//   inputFull: {
//     width: "100%",
//     padding: "12px",
//     marginTop: "15px",
//     borderRadius: "10px",
//     border: "none",
//     background: "rgba(255,255,255,0.85)",
//     outline: "none",
//   },

//   textarea: {
//     width: "100%",
//     padding: "12px",
//     marginTop: "15px",
//     borderRadius: "10px",
//     border: "none",
//     minHeight: "80px",
//     background: "rgba(255,255,255,0.85)",
//   },

//   uploadBox: {
//     marginTop: "15px",
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//   },

//   /* NAV BUTTONS */
//   nav: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginTop: "25px",
//   },

//   backBtn: {
//     padding: "10px 20px",
//     borderRadius: "20px",
//     border: "none",
//     background: "#ccc",
//     cursor: "pointer",
//   },

//   nextBtn: {
//     padding: "12px 30px",
//     borderRadius: "25px",
//     border: "none",
//     background: "linear-gradient(to right, #2c7da0, #2a9d8f)",
//     color: "#fff",
//     cursor: "pointer",
//   },
// };

// export default Studentresume;





// import React, { useState } from "react";

// /* STEP COLORS */
// const steps = [
//   { name: "Contacts", color: "#00b4d8" },
//   { name: "Experience", color: "#2ec4b6" },
//   { name: "Education", color: "#90dbf4" },
//   { name: "Skills", color: "#52b788" },
//   { name: "Summary", color: "#80ed99" },
//   { name: "Finalize", color: "#48cae4" },
// ];

// function Studentresume() {
//   const [step, setStep] = useState(0);

//   const nextStep = () => {
//     if (step < steps.length - 1) setStep(step + 1);
//   };

//   const prevStep = () => {
//     if (step > 0) setStep(step - 1);
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.container}>

//         {/* STEP HEADER */}
//         <div style={styles.stepBar}>
//           {steps.map((s, i) => (
//             <div key={i} style={styles.stepItem}>
              
//               <div
//                 style={{
//                   ...styles.circle,
//                   background:
//                     i <= step ? s.color : "rgba(255,255,255,0.3)",
//                   transform: i === step ? "scale(1.2)" : "scale(1)",
//                   boxShadow:
//                     i === step
//                       ? `0 0 12px ${s.color}`
//                       : "none",
//                 }}
//                 className="circle"
//               />

//               <p
//                 style={{
//                   ...styles.stepText,
//                   color: i === step ? s.color : "#ddd",
//                   transform: i === step ? "scale(1.1)" : "scale(1)",
//                 }}
//                 className="stepText"
//               >
//                 {s.name}
//               </p>
//             </div>
//           ))}
//         </div>

//         {/* FORM CARD */}
//         <div style={styles.card}>
//           {step === 0 && <ContactStep />}
//           {step === 1 && <ExperienceStep />}
//           {step === 2 && <EducationStep />}
//           {step === 3 && <SkillsStep />}
//           {step === 4 && <SummaryStep />}
//           {step === 5 && <FinalizeStep />}

//           {/* NAVIGATION */}
//           <div style={styles.nav}>
//             {step > 0 && (
//               <button style={styles.backBtn} onClick={prevStep}>
//                 Back
//               </button>
//             )}
//             <button style={styles.nextBtn} onClick={nextStep}>
//               {step === steps.length - 1 ? "Finish" : "Next"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* HOVER CSS */}
//       <style>
//         {`
//         .circle {
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }

//         .circle:hover {
//           transform: scale(1.5);
//           filter: brightness(1.2);
//         }

//         .stepText {
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }

//         .stepText:hover {
//           letter-spacing: 1px;
//         }
//         `}
//       </style>
//     </div>
//   );
// }

// /* ================= STEPS ================= */

// const ContactStep = () => (
//   <>
//     <h2>Contacts</h2>
//     <p style={styles.desc}>
//       Add your contact details to reach recruiters easily.
//     </p>

//     <div style={styles.grid}>
//       <input style={styles.input} placeholder="First Name" />
//       <input style={styles.input} placeholder="Last Name" />
//       <input style={styles.input} placeholder="Phone (+91)" />
//       <input style={styles.input} placeholder="Email" />
//     </div>

//     <input style={styles.inputFull} placeholder="Desired Job Title" />

//     <div style={styles.uploadBox}>
//       <input type="file" />
//       <span>Upload Photo</span>
//     </div>
//   </>
// );

// const ExperienceStep = () => (
//   <>
//     <h2>Experience</h2>
//     <input style={styles.inputFull} placeholder="Company Name" />
//     <input style={styles.inputFull} placeholder="Role" />
//     <textarea style={styles.textarea} placeholder="Description" />
//   </>
// );

// const EducationStep = () => (
//   <>
//     <h2>Education</h2>
//     <input style={styles.inputFull} placeholder="College Name" />
//     <input style={styles.inputFull} placeholder="Degree" />
//     <input style={styles.inputFull} placeholder="Year" />
//   </>
// );

// const SkillsStep = () => (
//   <>
//     <h2>Skills</h2>
//     <input style={styles.inputFull} placeholder="Your Skills" />
//   </>
// );

// const SummaryStep = () => (
//   <>
//     <h2>Summary</h2>
//     <textarea style={styles.textarea} placeholder="Career Summary" />
//   </>
// );

// const FinalizeStep = () => (
//   <>
//     <h2>Finalize</h2>
//     <p>Review your details and generate resume.</p>
//   </>
// );

// /* ================= STYLES ================= */

// const styles = {
//   page: {
//     height: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     background:
//       "linear-gradient(135deg, #7fa6b1, #6c8f8a, #8aa89e)",
//     fontFamily: "Segoe UI, sans-serif",
//   },

//   container: {
//     width: "900px",
//   },

//   stepBar: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginBottom: "20px",
//   },

//   stepItem: {
//     textAlign: "center",
//     flex: 1,
//   },

//   circle: {
//     width: "14px",
//     height: "14px",
//     borderRadius: "50%",
//     margin: "0 auto",
//   },

//   stepText: {
//     fontSize: "13px",
//     marginTop: "6px",
//   },

//   card: {
//     background: "rgba(255,255,255,0.15)",
//     backdropFilter: "blur(15px)",
//     padding: "30px",
//     borderRadius: "20px",
//     color: "#fff",
//     transition: "all 0.4s ease",
//   },

//   desc: {
//     fontSize: "14px",
//     marginBottom: "20px",
//   },

//   grid: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr",
//     gap: "15px",
//   },

//   input: {
//     padding: "12px",
//     borderRadius: "10px",
//     border: "none",
//     background: "rgba(255,255,255,0.85)",
//     outline: "none",
//   },

//   inputFull: {
//     width: "100%",
//     padding: "12px",
//     marginTop: "15px",
//     borderRadius: "10px",
//     border: "none",
//     background: "rgba(255,255,255,0.85)",
//     outline: "none",
//   },

//   textarea: {
//     width: "100%",
//     padding: "12px",
//     marginTop: "15px",
//     borderRadius: "10px",
//     border: "none",
//     minHeight: "80px",
//     background: "rgba(255,255,255,0.85)",
//   },

//   uploadBox: {
//     marginTop: "15px",
//     display: "flex",
//     alignItems: "center",
//     gap: "10px",
//   },

//   nav: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginTop: "25px",
//   },

//   backBtn: {
//     padding: "10px 20px",
//     borderRadius: "20px",
//     border: "none",
//     background: "#ccc",
//     cursor: "pointer",
//   },

//   nextBtn: {
//     padding: "12px 30px",
//     borderRadius: "25px",
//     border: "none",
//     background: "linear-gradient(to right, #2c7da0, #2a9d8f)",
//     color: "#fff",
//     cursor: "pointer",
//   },
// };

// export default Studentresume;









// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// /* STEP COLORS */

// const steps = [
//   { name: "Contacts", color: "#00b4d8" },
//   { name: "Experience", color: "#2ec4b6" },
//   { name: "Education", color: "#90dbf4" },
//   { name: "Skills", color: "#52b788" },
//   { name: "Summary", color: "#80ed99" },
//   { name: "Finalize", color: "#48cae4" },
// ];

// function Studentresume() {

//   const navigate = useNavigate();

//   const [step, setStep] = useState(0);

//   const nextStep = () => {

//     if (step < steps.length - 1) {

//       setStep(step + 1);

//     } else {

//       navigate("/resume-preview"); // change route if needed

//     }

//   };

//   const prevStep = () => {

//     if (step > 0) setStep(step - 1);

//   };

//   return (

//     <div style={styles.page}>

//       {/* HOME BUTTON */}

//       <button
//         style={styles.homeBtn}
//         onClick={() => navigate("/")}
//       >

//         ← Back to Home

//       </button>


//       <div style={styles.container}>

//         {/* STEP HEADER */}

//         <div style={styles.stepBar}>

//           {steps.map((s, i) => (

//             <div
//               key={i}
//               style={styles.stepItem}
//               onClick={() => setStep(i)}
//             >

//               <div

//                 style={{
//                   ...styles.circle,
//                   background:
//                     i <= step ? s.color : "rgba(255,255,255,0.3)",
//                   transform:
//                     i === step ? "scale(1.2)" : "scale(1)",
//                   boxShadow:
//                     i === step
//                       ? `0 0 12px ${s.color}`
//                       : "none",
//                 }}

//                 className="circle"

//               />


//               <p

//                 style={{
//                   ...styles.stepText,
//                   color: i === step ? s.color : "#ddd",
//                 }}

//                 className="stepText"

//               >

//                 {s.name}

//               </p>

//             </div>

//           ))}

//         </div>


//         {/* FORM CARD */}

//         <div style={styles.card}>

//           {step === 0 && <ContactStep />}
//           {step === 1 && <ExperienceStep />}
//           {step === 2 && <EducationStep />}
//           {step === 3 && <SkillsStep />}
//           {step === 4 && <SummaryStep />}
//           {step === 5 && <FinalizeStep />}


//           {/* NAVIGATION */}

//           <div style={styles.nav}>

//             {step > 0 && (

//               <button
//                 style={styles.backBtn}
//                 onClick={prevStep}
//               >

//                 Back

//               </button>

//             )}


//             <button
//               style={styles.nextBtn}
//               onClick={nextStep}
//             >

//               {step === steps.length - 1
//                 ? "Generate Resume"
//                 : "Next"}

//             </button>

//           </div>

//         </div>

//       </div>


//       {/* HOVER CSS */}

//       <style>

//         {`

// .circle {

// transition:.3s;

// cursor:pointer;

// }

// .circle:hover {

// transform:scale(1.5);

// filter:brightness(1.2);

// }

// .stepText {

// transition:.3s;

// cursor:pointer;

// }

// .stepText:hover {

// letter-spacing:1px;

// }

// `}

//       </style>

//     </div>

//   );

// }


// /* ================= STEPS ================= */

// const ContactStep = () => (

//   <>

//     <h2>Contacts</h2>

//     <p style={styles.desc}>

//       Add your contact details to reach recruiters easily.

//     </p>


//     <div style={styles.grid}>

//       <input style={styles.input} placeholder="First Name" />
//       <input style={styles.input} placeholder="Last Name" />
//       <input style={styles.input} placeholder="Phone (+91)" />
//       <input style={styles.input} placeholder="Email" />

//     </div>


//     <input
//       style={styles.inputFull}
//       placeholder="Desired Job Title"
//     />


//     <div style={styles.uploadBox}>

//       <input type="file" />

//       <span>Upload Photo</span>

//     </div>

//   </>

// );


// const ExperienceStep = () => (

//   <>

//     <h2>Experience</h2>

//     <input
//       style={styles.inputFull}
//       placeholder="Company Name"
//     />

//     <input
//       style={styles.inputFull}
//       placeholder="Role"
//     />

//     <textarea
//       style={styles.textarea}
//       placeholder="Description"
//     />

//   </>

// );


// const EducationStep = () => (

//   <>

//     <h2>Education</h2>

//     <input
//       style={styles.inputFull}
//       placeholder="College Name"
//     />

//     <input
//       style={styles.inputFull}
//       placeholder="Degree"
//     />

//     <input
//       style={styles.inputFull}
//       placeholder="Year"
//     />

//   </>

// );


// const SkillsStep = () => (

//   <>

//     <h2>Skills</h2>

//     <input
//       style={styles.inputFull}
//       placeholder="Your Skills"
//     />

//   </>

// );


// const SummaryStep = () => (

//   <>

//     <h2>Summary</h2>

//     <textarea
//       style={styles.textarea}
//       placeholder="Career Summary"
//     />

//   </>

// );


// const FinalizeStep = () => (

//   <>

//     <h2>Finalize</h2>

//     <p>

//       Review your details and click Generate Resume.

//     </p>

//   </>

// );


// /* ================= STYLES ================= */

// const styles = {

// page:{
// height:"100vh",
// display:"flex",
// justifyContent:"center",
// alignItems:"center",
// background:"linear-gradient(135deg,#7fa6b1,#6c8f8a,#8aa89e)",
// fontFamily:"Segoe UI"
// },

// homeBtn:{
// position:"absolute",
// top:"20px",
// left:"20px",
// padding:"10px 20px",
// borderRadius:"20px",
// border:"none",
// background:"white",
// cursor:"pointer"
// },

// container:{width:"900px"},

// stepBar:{
// display:"flex",
// justifyContent:"space-between",
// marginBottom:"20px"
// },

// stepItem:{
// textAlign:"center",
// flex:1
// },

// circle:{
// width:"14px",
// height:"14px",
// borderRadius:"50%",
// margin:"0 auto"
// },

// stepText:{
// fontSize:"13px",
// marginTop:"6px"
// },

// card:{
// background:"rgba(255,255,255,0.15)",
// backdropFilter:"blur(15px)",
// padding:"30px",
// borderRadius:"20px",
// color:"#fff"
// },

// desc:{
// fontSize:"14px",
// marginBottom:"20px"
// },

// grid:{
// display:"grid",
// gridTemplateColumns:"1fr 1fr",
// gap:"15px"
// },

// input:{
// padding:"12px",
// borderRadius:"10px",
// border:"none",
// background:"rgba(255,255,255,0.85)"
// },

// inputFull:{
// width:"100%",
// padding:"12px",
// marginTop:"15px",
// borderRadius:"10px",
// border:"none",
// background:"rgba(255,255,255,0.85)"
// },

// textarea:{
// width:"100%",
// padding:"12px",
// marginTop:"15px",
// borderRadius:"10px",
// border:"none",
// minHeight:"80px",
// background:"rgba(255,255,255,0.85)"
// },

// uploadBox:{
// marginTop:"15px",
// display:"flex",
// alignItems:"center",
// gap:"10px"
// },

// nav:{
// display:"flex",
// justifyContent:"space-between",
// marginTop:"25px"
// },

// backBtn:{
// padding:"10px 20px",
// borderRadius:"20px",
// border:"none",
// background:"#ccc",
// cursor:"pointer"
// },

// nextBtn:{
// padding:"12px 30px",
// borderRadius:"25px",
// border:"none",
// background:"linear-gradient(to right,#2c7da0,#2a9d8f)",
// color:"#fff",
// cursor:"pointer"
// }

// };

// export default Studentresume;





import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/* STEP COLORS */

const steps = [
  { name: "Contacts", color: "#00b4d8" },
  { name: "Experience", color: "#2ec4b6" },
  { name: "Education", color: "#90dbf4" },
  { name: "Skills", color: "#52b788" },
  { name: "Summary", color: "#80ed99" },
  { name: "Finalize", color: "#48cae4" },
];

function Studentresume() {

  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  const nextStep = () => {

    if (step < steps.length - 1) {

      setStep(step + 1);

    } else {

      // FINAL STEP NAVIGATION
      navigate("/resume-preview");

    }

  };

  const prevStep = () => {

    if (step > 0) setStep(step - 1);

  };

  return (

    <div style={styles.page}>

      {/* BACK TO HOME */}

      <button
        style={styles.homeBtn}
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>


      <div style={styles.container}>

        {/* STEP HEADER */}

        <div style={styles.stepBar}>

          {steps.map((s, i) => (

            <div
              key={i}
              style={styles.stepItem}
              onClick={() => setStep(i)}
            >

              <div

                style={{
                  ...styles.circle,
                  background:
                    i <= step
                      ? s.color
                      : "rgba(255,255,255,0.3)",
                  transform:
                    i === step
                      ? "scale(1.2)"
                      : "scale(1)",
                  boxShadow:
                    i === step
                      ? `0 0 12px ${s.color}`
                      : "none",
                }}

                className="circle"

              />


              <p

                style={{
                  ...styles.stepText,
                  color:
                    i === step
                      ? s.color
                      : "#ddd",
                }}

                className="stepText"

              >

                {s.name}

              </p>

            </div>

          ))}

        </div>


        {/* FORM CARD */}

        <div style={styles.card}>

          {step === 0 && <ContactStep />}
          {step === 1 && <ExperienceStep />}
          {step === 2 && <EducationStep />}
          {step === 3 && <SkillsStep />}
          {step === 4 && <SummaryStep />}
          {step === 5 && <FinalizeStep />}


          {/* NAVIGATION BUTTONS */}

          <div style={styles.nav}>

            {step > 0 && (

              <button
                style={styles.backBtn}
                onClick={prevStep}
              >
                Back
              </button>

            )}


            <button
              style={styles.nextBtn}
              onClick={nextStep}
            >

              {step === steps.length - 1
                ? "Generate Resume"
                : "Next"}

            </button>

          </div>

        </div>

      </div>


      {/* HOVER EFFECT CSS */}

      <style>

        {`

.circle {

transition:.3s;

cursor:pointer;

}

.circle:hover {

transform:scale(1.5);

filter:brightness(1.2);

}

.stepText {

transition:.3s;

cursor:pointer;

}

.stepText:hover {

letter-spacing:1px;

}

`}

      </style>

    </div>

  );

}


/* ================= STEPS ================= */

const ContactStep = () => (

  <>

    <h2>Contacts</h2>

    <p style={styles.desc}>
      Add your contact details to reach recruiters easily.
    </p>


    <div style={styles.grid}>

      <input style={styles.input} placeholder="First Name" />
      <input style={styles.input} placeholder="Last Name" />
      <input style={styles.input} placeholder="Phone (+91)" />
      <input style={styles.input} placeholder="Email" />

    </div>


    <input
      style={styles.inputFull}
      placeholder="Desired Job Title"
    />


    <div style={styles.uploadBox}>

      <input type="file" />

      <span>Upload Photo</span>

    </div>

  </>

);


const ExperienceStep = () => (

  <>

    <h2>Experience</h2>

    <input
      style={styles.inputFull}
      placeholder="Company Name"
    />

    <input
      style={styles.inputFull}
      placeholder="Role"
    />

    <textarea
      style={styles.textarea}
      placeholder="Description"
    />

  </>

);


const EducationStep = () => (

  <>

    <h2>Education</h2>

    <input
      style={styles.inputFull}
      placeholder="College Name"
    />

    <input
      style={styles.inputFull}
      placeholder="Degree"
    />

    <input
      style={styles.inputFull}
      placeholder="Year"
    />

  </>

);


const SkillsStep = () => (

  <>

    <h2>Skills</h2>

    <input
      style={styles.inputFull}
      placeholder="Your Skills"
    />

  </>

);


const SummaryStep = () => (

  <>

    <h2>Summary</h2>

    <textarea
      style={styles.textarea}
      placeholder="Career Summary"
    />

  </>

);


const FinalizeStep = () => (

  <>

    <h2>Finalize</h2>

    <p>
      Review your details and click Generate Resume.
    </p>

  </>

);


/* ================= STYLES ================= */

const styles = {

page:{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#7fa6b1,#6c8f8a,#8aa89e)",
fontFamily:"Segoe UI"
},

homeBtn:{
position:"absolute",
top:"20px",
left:"20px",
padding:"10px 20px",
borderRadius:"20px",
border:"none",
background:"white",
cursor:"pointer"
},

container:{width:"900px"},

stepBar:{
display:"flex",
justifyContent:"space-between",
marginBottom:"20px"
},

stepItem:{
textAlign:"center",
flex:1
},

circle:{
width:"14px",
height:"14px",
borderRadius:"50%",
margin:"0 auto"
},

stepText:{
fontSize:"13px",
marginTop:"6px"
},

card:{
background:"rgba(255,255,255,0.15)",
backdropFilter:"blur(15px)",
padding:"30px",
borderRadius:"20px",
color:"#fff"
},

desc:{
fontSize:"14px",
marginBottom:"20px"
},

grid:{
display:"grid",
gridTemplateColumns:"1fr 1fr",
gap:"15px"
},

input:{
padding:"12px",
borderRadius:"10px",
border:"none",
background:"rgba(255,255,255,0.85)"
},

inputFull:{
width:"100%",
padding:"12px",
marginTop:"15px",
borderRadius:"10px",
border:"none",
background:"rgba(255,255,255,0.85)"
},

textarea:{
width:"100%",
padding:"12px",
marginTop:"15px",
borderRadius:"10px",
border:"none",
minHeight:"80px",
background:"rgba(255,255,255,0.85)"
},

uploadBox:{
marginTop:"15px",
display:"flex",
alignItems:"center",
gap:"10px"
},

nav:{
display:"flex",
justifyContent:"space-between",
marginTop:"25px"
},

backBtn:{
padding:"10px 20px",
borderRadius:"20px",
border:"none",
background:"#ccc",
cursor:"pointer"
},

nextBtn:{
padding:"12px 30px",
borderRadius:"25px",
border:"none",
background:"linear-gradient(to right,#2c7da0,#2a9d8f)",
color:"#fff",
cursor:"pointer"
}

};

export default Studentresume;
