



// import { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   ChevronFirst,
//   ChevronLast,
//   Home,
//   FolderOpen,
//   Users,
//   Calendar,
//   FileText,
//   DollarSign,
//   Settings,
// } from "lucide-react";

// export default function Sidebar() {
//   const [expanded, setExpanded] = useState(true);
//   const location = useLocation();

//   const menuItems = [
//     { name: "Dashboard", icon: <Home size={20} />, path: "/app/dashboard" },
//     { name: "Cases", icon: <FolderOpen size={20} />, path: "/app/cases" },
//     { name: "Clients", icon: <Users size={20} />, path: "/app/clients" },
//     { name: "Hearings", icon: <Calendar size={20} />, path: "/app/hearings" },
//     { name: "Documents", icon: <FileText size={20} />, path: "/app/documents" },
//     { name: "Financials", icon: <DollarSign size={20} />, path: "/app/financials" },
//     { name: "Settings", icon: <Settings size={20} />, path: "/app/settings" },
//   ];

//   return (
//     <aside
//       className="h-screen bg-white shadow-md border-r transition-all duration-300 fixed md:static z-50"
//       style={{ width: expanded ? "240px" : "80px" }}
//     >
//       {/* Header */}
//       <div className="flex items-center justify-between px-4 py-3 border-b">
//         <h2
//           className={`font-bold text-xl text-red-700 transition-all ${
//             expanded ? "opacity-100" : "opacity-0 hidden"
//           }`}
//         >
//           Advocate
//         </h2>
//         <button
//           onClick={() => setExpanded(!expanded)}
//           className="p-2 rounded-lg hover:bg-gray-100"
//         >
//           {expanded ? <ChevronFirst /> : <ChevronLast />}
//         </button>
//       </div>

//       {/* Menu */}
//       <ul className="mt-4">
//         {menuItems.map((item) => {
//           const active = location.pathname === item.path;
//           return (
//             <li key={item.name}>
//               <Link
//                 to={item.path}
//                 className={`flex items-center px-4 py-2 my-1 rounded-lg transition-colors ${
//                   active
//                     ? "bg-red-100 text-red-700 font-semibold"
//                     : "text-gray-600 hover:bg-gray-50"
//                 }`}
//               >
//                 {item.icon}
//                 {expanded && <span className="ml-3">{item.name}</span>}
//               </Link>
//             </li>
//           );
//         })}
//       </ul>
//     </aside>
//   );
// }
