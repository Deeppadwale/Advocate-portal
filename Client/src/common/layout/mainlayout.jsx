// import { Routes, Route, Navigate } from "react-router-dom";

// import Navbar from "./navbar";
// import Dashbor from "../../Pages/allpages/Dashbor";
// import Cases from "../../Pages/allpages/Cases";
// import Clients from "../../Pages/allpages/Clients";
// import Hearings from "../../Pages/allpages/Hearings";
// import Documents from "../../Pages/allpages/Documents";
// import Financials from "../../Pages/allpages/Financials";
// import CompanyMaster from "../../components/CompanyCreation/CompanyCreation";
// import CompanyList from "../../components/CompanyCreation/Companylist";
// import Contact from "../../components/contact/contact";
// import GroupCode from "../../components/CompanyCreation/groupCode";
// export default function MainLayout() {
//   return (
//     <div className="flex h-screen bg-gray-100">

//       <div className="flex flex-col flex-1">
//         <Navbar />

//         <main className="flex-1 overflow-y-auto p-6">
//           <Routes>

//             {/* Default route inside /app */}
//             <Route path="/" element={<Navigate to="company_list" />} />

//             {/* Pages */}
//             <Route path="dashboard" element={<Dashbor /> } />
//             <Route path="cases" element={<Cases />} />
//             <Route path="clients" element={<Clients />} />
//             <Route path="hearings" element={<Hearings />} />
//             <Route path="documents" element={<Documents />} />
//             <Route path="financials" element={<Financials />} />
//             <Route path="contact" element={<Contact />} />
//             <Route path="/groupcode" element={<GroupCode  />} />

//             {/* Company pages */}
//             <Route path="company-master" element={<CompanyMaster />} />
//             <Route path="company_list" element={<CompanyList />} />

//             {/* Catch all inside /app */}
//             <Route path="*" element={<Navigate to="dashboard" />} />

//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }
