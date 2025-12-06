// import { BrowserRouter as Router, Routes, Route, Navigate, useLocation  } from "react-router-dom";

// import FirmLoginPage from "./Pages/Login/Login";
// import RegisterFirmPage from "./Pages/Login/FarmRegistration";

// import Navbar from "./common/layout/navbar";

// import Dashbor from "./Pages/allpages/Dashbor";
// import Cases from "./Pages/allpages/Cases";
// import Clients from "./Pages/allpages/Clients";
// import Hearings from "./Pages/allpages/Hearings";
// import Documents from "./Pages/allpages/Documents";
// import Financials from "./Pages/allpages/Financials";
// import Contact from "./components/contact/contact";
// import GroupCode from "./components/CompanyCreation/groupCode";
// import CompanyMaster from "./components/CompanyCreation/CompanyCreation";
// import CompanyList from "./components/CompanyCreation/Companylist";

// function App() {
//   const location = useLocation();
//   const {pathname} = location;
//   const hideNavbar = ["/app/company_list"].includes(pathname);
//   return (
//     <Router>
//       <Routes>
//         {/* ---------------- PUBLIC ROUTES ---------------- */}

//         {/* Default route = Login */}
//         <Route path="/" element={<FirmLoginPage />} />

//         {/* Login */}
//         <Route path="/FirmLoginPage" element={<FirmLoginPage />} />

//         {/* Register */}
//         <Route path="/RegisterFirmPage" element={<RegisterFirmPage />} />

//         {/* ---------------- APP ROUTES (with Navbar) ---------------- */}
//         <Route
//           path="/app/*"
//           element={
//             <div className="flex flex-col h-screen bg-gray-100">
//               <div>{!hideNavbar &&  <Navbar />}
             

//               <main className="flex-1 overflow-y-auto p-6">
//                 <Routes>
//                   {/* DEFAULT inside /app → company list */}
//                   <Route path="/" element={<Navigate to="company_list" />} />

//                   {/* Pages */}
//                   <Route path="dashboard" element={<Dashbor />} />
//                   <Route path="cases" element={<Cases />} />
//                   <Route path="clients" element={<Clients />} />
//                   <Route path="hearings" element={<Hearings />} />
//                   <Route path="documents" element={<Documents />} />
//                   <Route path="financials" element={<Financials />} />
//                   <Route path="contact" element={<Contact />} />
//                   <Route path="groupcode" element={<GroupCode />} />
//                   <Route path="company_master" element={<CompanyMaster />} />
//                   <Route path="company_list" element={<CompanyList />} />

//                   {/* Fallback */}
//                   <Route path="*" element={<Navigate to="dashboard" />} />
//                 </Routes>
//               </main>
//               </div>
//             </div>
//           }
//         />

//         {/* Catch-all redirect */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
// import { useMemo } from "react";

// import FirmLoginPage from "./Pages/Login/Login";
// import RegisterFirmPage from "./Pages/Login/FarmRegistration";

// import Navbar from "./common/layout/navbar";
// import Dashbor from "./Pages/allpages/Dashbor";
// import Cases from "./Pages/allpages/Cases";
// import Clients from "./Pages/allpages/Clients";
// import Hearings from "./Pages/allpages/Hearings";
// import Documents from "./Pages/allpages/Documents";
// import Financials from "./Pages/allpages/Financials";
// import Contact from "./components/contact/contact";
// import GroupCode from "./components/CompanyCreation/groupCode";
// import CompanyMaster from "./components/CompanyCreation/CompanyCreation";
// import CompanyList from "./components/CompanyCreation/Companylist";

// function LayoutWithNavbar() {
//   const location = useLocation();
//   const hideNavbarPaths = ["/app/company_list"];
//   const hideNavbar = useMemo(() => hideNavbarPaths.includes(location.pathname), [location]);

//   return (
//     <div className="flex flex-col h-screen bg-gray-100">
//       {!hideNavbar && <Navbar />}
//       <main className="flex-1 overflow-y-auto p-6">
//         <Routes>
//           <Route path="/" element={<Navigate to="company_list" />} />
//           <Route path="dashboard" element={<Dashbor />} />
//           <Route path="cases" element={<Cases />} />
//           <Route path="clients" element={<Clients />} />
//           <Route path="hearings" element={<Hearings />} />
//           <Route path="documents" element={<Documents />} />
//           <Route path="financials" element={<Financials />} />
//           <Route path="contact" element={<Contact />} />
//           <Route path="groupcode" element={<GroupCode />} />
//           <Route path="company_master" element={<CompanyMaster />} />
//           <Route path="company_list" element={<CompanyList />} />
//           <Route path="*" element={<Navigate to="dashboard" />} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<FirmLoginPage />} />
//         <Route path="/FirmLoginPage" element={<FirmLoginPage />} />
//         <Route path="/RegisterFirmPage" element={<RegisterFirmPage />} />

//         {/* App Routes */}
//         <Route path="/app/*" element={<LayoutWithNavbar />} />

//         {/* Catch-all */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useMemo } from "react";
import routes from "./components/routesConfig";
import Navbar from "./common/layout/navbar";


// Layout that uses the config to conditionally hide navbar
function LayoutWithNavbar() {
  const location = useLocation();

  const hideNavbar = useMemo(() => {
    const route = routes.find((r) => r.path === location.pathname);
    return route?.hideNavbar || false;
  }, [location.pathname]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {!hideNavbar && <Navbar />}
      <main className="flex-1 overflow-y-auto p-6">
        <Routes>
          {routes
            .filter((r) => r.path.startsWith("/app/"))
            .map((route, i) => (
              <Route key={i} path={route.path.replace("/app", "")} element={<route.element />} />
            ))}
          {/* Default inside /app */}
          <Route path="/" element={<Navigate to="company_list" />} />
          <Route path="*" element={<Navigate to="usermaster" />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        {routes
          .filter((r) => !r.path.startsWith("/app/"))
          .map((route, i) => (
            <Route key={i} path={route.path} element={<route.element />} />
          ))}

        {/* App routes with navbar */}
        <Route path="/app/*" element={<LayoutWithNavbar />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
