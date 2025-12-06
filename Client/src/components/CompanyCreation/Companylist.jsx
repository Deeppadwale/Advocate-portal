import { useEffect, useState } from "react";
import { useGetCompaniesByFirmQueryQuery } from "../../services/CompanyApi";
import CompanyMaster from "./CompanyCreation";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function CompanyList() {
  debugger
  const firmCode = sessionStorage.getItem("firm_code");

  const { data, isLoading, isError } = useGetCompaniesByFirmQueryQuery(firmCode);
  const [showForm, setShowForm] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (data && (!data.companies || data.companies.length === 0)) {
      setShowForm(true);
    }
  }, [data]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );

  if (isError)
    return (
      <div className="text-red-500 text-center mt-6">Failed to load data</div>
    );

  const companies = data?.companies || [];

  const handleRowClick = (company) => {
    setSelectedCompany(company);
    setShowForm(true);
  };

  const handleDoubleClick = (company) => {
    // If you need to store selected company before redirect you can use sessionStorage
    sessionStorage.setItem("selected_company", JSON.stringify(company));

    // navigate("/contact");
    navigate("/usermaster");
  };

  if (showForm) {
    return (
      <div className="p-6">
        <CompanyMaster firmCode={firmCode} companyData={selectedCompany} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex flex-col items-center justify-center p-6">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold text-gray-800 mb-8"
      >
        {/* Companies */}
      </motion.h1>

      <div className="space-y-4 w-full max-w-lg">
        {companies.map((company, index) => (
          <motion.div
            key={company.Company_code}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}

            onClick={() => handleDoubleClick(company)}
            // onDoubleClick={() => handleDoubleClick(company)}  // 👈 DOUBLE CLICK

            className="bg-white border rounded-xl shadow-md p-4 text-center cursor-pointer hover:shadow-xl transition"
          >
            <p className="text-xl font-semibold text-gray-800">
              {company.Company_code} — {company.Company_name}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default CompanyList;
