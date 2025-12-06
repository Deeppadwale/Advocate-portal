// routesConfig.js
// import FirmLoginPage from "./Pages/Login/Login";
import FirmLoginPage from "./../Pages/Login/Login"
import RegisterFirmPage from "./../Pages/Login/FarmRegistration";



import Dashbor from "./../Pages/allpages/Dashbor";


import Cases from "./../Pages/allpages/Cases";
import Clients from "./../Pages/allpages/Clients"
import Hearings from "./../Pages/allpages/Hearings";
import Documents from "./../Pages/allpages/Documents";
import Financials from "./../Pages/allpages/Financials";
import Contact from "../components/contact/contact";
import GroupCode from "../components/CompanyCreation/groupCode";
import CompanyMaster from "../components/CompanyCreation/CompanyCreation";
import CompanyList from "../components/CompanyCreation/Companylist";
import UserMaster from "../Pages/Login/userMaster";

const routes = [
  // Public Routes
  { 
    path: "/", element: FirmLoginPage, hideNavbar: true },
  { 
    path: "/FirmLoginPage", element: FirmLoginPage, hideNavbar: true },
  { 
    path: "/RegisterFirmPage", element: RegisterFirmPage, hideNavbar: true },
  {
    path: "/usermaster", element: UserMaster , hideNavbar: true
  },

  // App Routes
  { path: "/app/dashboard", element: Dashbor },
  { path: "/app/cases", element: Cases },
  { path: "/app/clients", element: Clients },
  { path: "/app/hearings", element: Hearings },
  { path: "/app/documents", element: Documents },
  { path: "/app/financials", element: Financials },
  { path: "/app/contact", element: Contact },
  { path: "/app/groupcode", element: GroupCode },
  { path: "/app/company_master", element: CompanyMaster },
  { path: "/app/company_list", element: CompanyList, hideNavbar: true }, // hideNavbar here
];

export default routes;
