// import React from "react";
// //import { BrowserRouter as Router, Route, Routes, Link } from  "react-router-dom"
// import Login from "./Login";
// import Register from "./Register";
// //import Privateroute from "./Privateroute";
// import Home from "./Home";
// import Services from "./Services";
// import Plans from "./Plans";
//  import Quoteplan from "./Quoteplan";
//  import AIcopilot from "./AIcopilot";
//   import Talentassessment from "./Talentassessment";
//  import Talentacquisition from "./Talentacquisition";
//   import BlogPage from "./BlogPage";
//   import AIHRblogpage from "./AIHRblogpage";
// import SoftSkills2026blogpage from "./softskills2026blogpage";
//   import Emotionalstabilityblogpage from "./Emotionalstabilityblogpage";
//   import AIHRTransformingblogpage from "./AIHRTransformingblogpage";
//  import DataDrivenblogpage from "./Datadrivenblogpage";
//   import Predictiveanalyticblogpage from "./Predectiveanalyticblogpage";
//   import Remotehiringblogpage from "./Remotehiringblogpage";
//   import Workforceplanningblogpage from "./Workforceplanningblogpage";
//  import Exploresolutions from "./Explorebutton";
//   import ScheduleMeeting from "./Schedulemeeting";
//   import Contact from "./Contact";
//   import About from "./About";
//   import Feedback from "./Feedback";
//   import Learnmore from "./Learnmore";
//  import CVPlans from "./CVplans";
//   import CoPilotPlans from "./COpilotplans";
//   import AIInterviewPlans from "./AIInterviewplans";
//  import Login2 from "./Login2";
//  import CVScanner from "./CVScanner.jsx";
//  import AdminDashboard from "./Admindashboard.jsx";
//  import Registeredusers from "./RegisteredUsers.jsx";
// import TotalResumes from "./Totalresumes.jsx";
// import Schedulemeeting from "./Schedulemeeting.jsx";
// import Deletedusers from "./Deletedusers.jsx";
// import Studentresume from "./Studentresume.jsx";
// import Forgotpassword from "./Resetpassword.jsx"

// function App() {
//   return (
//     <div>
//       {/* <Services/> */}
//       <Register/>
//       {/* <Login/> */}
//       {/* <Home/> */}
//       {/* <Registeredusers/> */}
//       {/* <AdminDashboard/> */}
//       {/* <TotalResumes/> */}
//       {/* <Deletedusers/> */}
//       {/* <Plans/> */}
//        {/* <AIcopilot/> */}
//        {/* <BlogPage/> */}
//        {/* <AIHRblogpage/> */}
//       {/* <SoftSkills2026blogpage/> */}
//       {/* <Emotionalstabilityblogpage/> */}
//       {/* <AIHRTransformingblogpage/> */}
//       {/* <DataDrivenblogpage/> */}
//       {/* <Predictiveanalyticblogpage/> */}
//       {/* <Remotehiringblogpage/> */}
//       {/* <Workforceplanningblogpage/> */}
//       {/* <Exploresolutions/> */}
//        {/* <Contact/> */}
//        {/* <About/> */}
//        {/* <Feedback/> */}
//        {/* <Learnmore/> */}
//        {/* <AIInterviewPlans/> */}
//       {/* <Studentresume/> */}
//        {/* <Forgotpassword/> */}
//     </div>
//   );
// }
// export default App;




// // function App() {
// //   return (
// //     <div>
// //       <Router>

// //         {/* Navigation */}
// //         <ol>
// //           <li>
// //             <Link to="/Login">Login</Link>
// //           </li>
// //           <li>
// //             <Link to="/Register">Register</Link>
// //           </li>
// //         </ol>

// //         {/* Routes */}
// //         <Routes>
// //           <Route path="/Login" element={<Login />} />

// //           <Route
// //             path="/Register"
// //             element={
// //               <Privateroute>
// //                 <Register />
// //               </Privateroute>
// //             }
// //           />
// //         </Routes>

// //       </Router>
// //     </div>
// //   );
// // }

// // export default App;





//  import { Routes, Route } from "react-router-dom";
//  import Login from "./Login";
//  import Register from "./Register";
//  import Home from "./Home";

//  function App(){
//    return(
//     <div>
//        <Routes>
//         <Route path="/" element={<Login/>}/>
//         <Route path="/register" element={<Register/>}/>
//         <Route path="/home" element={<Home/>}/>
//       </Routes>
//  </div>
// )
// }

//  export default App;


import React from "react";
import { BrowserRouter as Router , Routes , Route } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import Resetpassword from "./Resetpassword"
import NewPassword from "./Newpassword";
import Services from "./Services";
import Plans from "./Plans";
import BlogPage from "./BlogPage";
import Contact from "./Contact";
import Learnmore from "./Learnmore";
// import Feedback from "./Feedback";
import About from "./About";
import Studentresume from "./Studentresume";

function App() {
 return (
   <Router>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} /> 
    <Route path="/plans" element={<Plans />} />
    <Route path="/Services" element={<Services />} /> 
    <Route path="/reset-password" element={<Resetpassword />} />
    <Route path="/new-password" element={<NewPassword />} />
    <Route path="/blog" element={<BlogPage />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/learnmore" element={<Learnmore />} />
    {/* <Route path="/feedback" element={<Feedback />} /> */}
    <Route path="/about" element={<About />} />
    <Route path="/studentresume" element={<Studentresume />} />
    </Routes>
   </Router>
  );
 }

export default App;


// import React from "react";
// import { BrowserRouter as Router } from "react-router-dom";
// import Forgotpassword from "./Resetpassword.jsx";

// function App() {
//   return (
//     <Router>
//       <Forgotpassword />
//     </Router>
//   );
// }

// export default App;