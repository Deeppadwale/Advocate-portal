// import { useState, useEffect } from "react";
// import TableUtility from "../../common/TableUtility/TableUtility";
// import { PencilSquareIcon, CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
// import { Trash2 } from "lucide-react";
// import Modal from "../../common/Modal/Modal";
// import CreateNewButton from "../../common/Buttons/AddButton";

// import {
//   useGetCompaniesByFirmQueryQuery,
//   useGetCompaniesMaxQuery,
//   useCreateCompanyMutation,
//   useUpdateCompanyMutation,
//   useDeleteCompanyMutation,
// } from "../../services/CompanyApi";

// import { useGetFirmsQuery } from "../../services/firmMasterApi";

// function CompanyMaster() {
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isConfirmDeleteModalOpen, setIsConfirmDeleteModalOpen] = useState(false);
//   const [companyIdToDelete, setCompanyIdToDelete] = useState(null);
//   const [editId, setEditId] = useState(null);
//   const [notification, setNotification] = useState({ show: false, message: "", type: "success" });

//   const [formData, setFormData] = useState({
//     Firm_code: "",
//     Company_code: "",
//     Company_name: "",
//     Address_name: "",
//     City_name: "",
//     State_name: "",
//     PIN: "",
//     Phone_number: "",
//     Email_id: "",
//     pan_number: "",
//     gst_number: "",
//     cst_number: "",
//     Created_BY: "",
//     logo: "",
//     Signature: "",
//   });

//   const { data: companies = [], isLoading, isError, refetch } = useGetCompaniesByFirmQueryQuery();
//   const { data: maxCompanyId = 0, refetch: refetchMaxId } = useGetCompaniesMaxQuery();
//   const { data: firms = [], isLoading: isFirmsLoading } = useGetFirmsQuery();

//   const [addCompany] = useCreateCompanyMutation();
//   const [updateCompany] = useUpdateCompanyMutation();
//   const [deleteCompany] = useDeleteCompanyMutation();

//   const showNotification = (message, type = "success") => {
//     setNotification({ show: true, message, type });
//     setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
//   };

//   useEffect(() => {
//     if (!editId && isModalOpen) {
//       setFormData((prev) => ({ ...prev, Company_code: (maxCompanyId + 1).toString() }));
//     }
//   }, [maxCompanyId, editId, isModalOpen]);

//   const handleAddNew = async () => {
//     setEditId(null);
//     resetForm();
//     await refetchMaxId();
//     setIsModalOpen(true);
//   };

//   // ✅ Handles text and file input changes
//   const handleInputChange = (e) => {
//     const { name, value, files } = e.target;
//     if (files && files.length > 0) {
//       setFormData((prev) => ({ ...prev, [name]: files[0] }));
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = new FormData();
//       Object.entries(formData).forEach(([key, value]) => {
//         if (value !== undefined && value !== null && value !== "") {
//           payload.append(key, value);
//         }
//       });

//       if (editId) {
//         await updateCompany({ companyId: Number(editId), ...formData }).unwrap();
//         showNotification("Company updated successfully!");
//       } else {
//         await addCompany(payload).unwrap();
//         showNotification("Company added successfully!");
//       }

//       resetForm();
//       setIsModalOpen(false);
//       refetch();
//     } catch (err) {
//       console.error("Error saving company:", err);
//       showNotification("Failed to save company!", "error");
//     }
//   };

// const handleEdit = (row) => {
//   setFormData({
//     Firm_code: row.Firm_code || "",
//     Company_code: row.Company_code.toString(),
//     Company_name: row.Company_name,
//     Address_name: row.Address_name,
//     City_name: row.City_name,
//     State_name: row.State_name,
//     PIN: row.PIN,
//     Phone_number: row.Phone_number,
//     Email_id: row.Email_id,
//     pan_number: row.pan_number,
//     gst_number: row.gst_number,
//     cst_number: row.cst_number,
//     Created_BY: row.Created_BY,
//     logo: row.logo, 
//     Signature: row.Signature,
//    // ✅ add
//   });

//   setEditId(row.Company_code);
//   setIsModalOpen(true);
// };


//   const openDeleteConfirmModal = (id) => {
//     setCompanyIdToDelete(id);
//     setIsConfirmDeleteModalOpen(true);
//   };

//   const confirmDelete = async () => {
//     if (companyIdToDelete) {
//       try {
//         await deleteCompany(Number(companyIdToDelete)).unwrap();
//         showNotification("Company deleted successfully!");
//         refetch();
//       } catch {
//         showNotification("Failed to delete company!", "error");
//       } finally {
//         setIsConfirmDeleteModalOpen(false);
//         setCompanyIdToDelete(null);
//       }
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       Firm_code: "",
//       Company_code: "",
//       Company_name: "",
//       Address_name: "",
//       City_name: "",
//       State_name: "",
//       PIN: "",
//       Phone_number: "",
//       Email_id: "",
//       pan_number: "",
//       gst_number: "",
//       cst_number: "",
//       Created_BY: "",
//       logo: null,
//       Signature: null,
//     });
//     setEditId(null);
//   };

//   const columns = [
//     { header: "Firm Code", accessor: "Firm_code" },
//     { header: "Company Code", accessor: "Company_code" },
//     { header: "Name", accessor: "Company_name" },
//     { header: "City", accessor: "City_name" },
//     { header: "State", accessor: "State_name" },
//     { header: "Phone", accessor: "Phone_number" },
//     { header: "Email", accessor: "Email_id" },
//     // {
//     //   header: "Action",
//     //   accessor: "action",
//     //   isAction: true,
//     //   className: "text-center",
//     //   actionRenderer: (row) => (
//     //     <div className="flex justify-center space-x-3">
//     //       <button
//     //         className="p-2 text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
//     //         onClick={() => handleEdit(row)}
//     //         title="Edit"
//     //       >
//     //         <PencilSquareIcon className="h-5 w-5" />
//     //       </button>
//     //       <button
//     //         className="p-2 text-red-600 bg-red-50 rounded-md hover:bg-red-100"
//     //         onClick={() => openDeleteConfirmModal(row.Company_code)}
//     //         title="Delete"
//     //       >
//     //         <Trash2 className="h-5 w-5" />
//     //       </button>
//     //     </div>
//     //   ),
//     // },
//   ];

//   if (isLoading || isFirmsLoading)
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-gray-600">Loading...</div>
//       </div>
//     );

//   if (isError) return <div className="text-center text-red-500 mt-8">Error loading data.</div>;

//   return (
//     <div className="bg-gray-50 min-h-screen font-inter">
//       {/* ✅ Notification Toast */}
//       {notification.show && (
//         <div
//           className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-md shadow-lg ${
//             notification.type === "success"
//               ? "bg-green-50 text-green-800 border border-green-200"
//               : "bg-red-50 text-red-800 border border-red-200"
//           }`}
//         >
//           {notification.type === "success" ? (
//             <CheckCircleIcon className="h-6 w-6 text-green-500 mr-2" />
//           ) : (
//             <XCircleIcon className="h-6 w-6 text-red-500 mr-2" />
//           )}
//           <span>{notification.message}</span>
//         </div>
//       )}

//       {/* ✅ Company Table */}
//       <TableUtility
//         headerContent={<CreateNewButton onClick={handleAddNew} />}
//         title="Company Master"
//         columns={columns}
//         data={companies}
//         pageSize={10}
//       />

//       {/* ✅ Add / Edit Modal */}
//       <Modal
//         isOpen={isModalOpen}
//         onClose={() => {
//           setIsModalOpen(false);
//           resetForm();
//         }}
//         title={editId ? "Edit Company" : "Add New Company"}
//       >
//         <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
//           {/* Firm Dropdown */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Firm</label>
//             <select
//               name="Firm_code"
//               value={formData.Firm_code}
//               onChange={handleInputChange}
//               className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               required
//             >
//               <option value="">Select Firm</option>
//               {firms.map((firm) => (
//                 <option key={firm.Firm_code} value={firm.Firm_code}>
//                   {firm.Firm_code}-{firm.Firm_name}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Other Fields */}
//           {Object.keys(formData)
//             .filter((key) => key !== "Firm_code")
//             .map((key) => (
//               <div key={key}>
//                 <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
//                   {key.replace(/_/g, " ")}
//                 </label>
//                 {key === "logo" || key === "Signature" ? (
//                   <input
//                     type="file"
//                     name={key}
//                     accept="image/*"
//                     onChange={handleInputChange}
//                     className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 ) : (
//                   <input
//                     type="text"
//                     name={key}
//                     value={formData[key]}
//                     onChange={handleInputChange}
//                     readOnly={key === "Company_code"}
//                     className={`w-full px-3 py-2 border rounded-md ${
//                       key === "Company_code"
//                         ? "bg-gray-100 cursor-not-allowed"
//                         : "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                     }`}
//                   />
//                 )}
//               </div>
//             ))}

//           <div className="flex justify-end space-x-3 pt-4">
//             <button
//               type="button"
//               onClick={() => {
//                 setIsModalOpen(false);
//                 resetForm();
//               }}
//               className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               className="px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700"
//             >
//               {editId ? "Update" : "Save"}
//             </button>
//           </div>
//         </form>
//       </Modal>


//       <Modal
//         isOpen={isConfirmDeleteModalOpen}
//         onClose={() => setIsConfirmDeleteModalOpen(false)}
//         title="Confirm Deletion"
//       >
//         <div className="p-4">
//           <p className="text-gray-700 text-lg mb-4">
//             Are you sure you want to delete this company?
//           </p>
//           <div className="flex justify-end space-x-3">
//             <button
//               type="button"
//               onClick={() => setIsConfirmDeleteModalOpen(false)}
//               className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="button"
//               onClick={confirmDelete}
//               className="px-4 py-2 rounded-md text-white bg-red-600 hover:bg-red-700"
//             >
//               Delete
//             </button>
//           </div>
//         </div>
//       </Modal>
//     </div>
//   );
// }

// export default CompanyMaster;
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { mixLinearColor, motion } from "framer-motion";

import {
  useGetCompaniesMaxQuery,
  useCreateCompanyMutation,
  useUpdateCompanyMutation,
} from "../../services/CompanyApi";

function CompanyMaster() {
  const navigate = useNavigate();
  const firmCode = sessionStorage.getItem("firm_code");

  const { data: maxCompanyId = 0 } = useGetCompaniesMaxQuery();

  const [addCompany] = useCreateCompanyMutation();
  const [updateCompany] = useUpdateCompanyMutation();

  const [editId] = useState(null);

  const [formData, setFormData] = useState({
    Firm_code: firmCode || "",
    Company_code: "",
    Company_name: "",
    Address_name: "",
    City_name: "",
    State_name: "",
    PIN: "",
    Phone_number: "",
    Email_id: "",
    pan_number: "",
    gst_number: "",
    cst_number: "",
    Created_BY: "",
    logo: "",
    Signature: "",
  });

  // Auto-generate company code
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      Company_code: (Number(maxCompanyId) + 1).toString(),
    }));
  }, [maxCompanyId]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files?.[0] || value,
    }));
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) payload.append(key, value);
      });

      if (editId) {
        await updateCompany({ companyId: editId, ...formData }).unwrap();
      } else {
        await addCompany(payload).unwrap();
      }

      // SUCCESSFUL REDIRECT TO SPECIFIC FIRM CODE
      navigate(`/company_list/${firmCode}`);

    } catch (error) {
      console.error("Error saving company:", error);
      alert("Failed to save company");
    }
  };

  return (
   
     <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen p-6 flex justify-center items-start">





      {/* Animated Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-9xl bg-white rounded-2xl shadow-2xl p-8 border border-gray-200"
      >

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold text-gray-800 mb-2 text-center"
        >
          Add New Company
        </motion.h1>

        {/* Form */}
        <form className="space-y-6 " onSubmit={handleSubmit}>

          {/* GRID START */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

            {/* Firm Code (col-span-1) */}
            {/* <div className="flex flex-col col-span-1">
            <label className="text-sm font-medium text-gray-700">Firm Code</label>
            <input
              type="text"
              name="Firm_code"
              value={formData.Firm_code}
              readOnly
              className="w-full px-3 py-2 mt-1 bg-gray-100 border rounded-lg shadow-inner cursor-not-allowed"
            />
            </div> */}

            {/* Dynamic Inputs */}
            {Object.keys(formData)
              .filter((key) => key !== "Firm_code")
              .map((key) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  className="flex flex-col col-span-1"
                >
                  <label className="text-sm font-medium text-gray-700 capitalize">
                    {key.replace(/_/g, " ")}
                  </label>

                  {key === "logo" || key === "Signature" ? (
                    <input
                      type="file"
                      name={key}
                      onChange={handleInputChange}
                      accept="image/*"
                      className="w-full mt-1 px-3 py-2 border rounded-lg bg-gray-50 shadow-sm text-gray-700"
                    />
                  ) : (
                    <input
                      type="text"
                      name={key}
                      value={formData[key]}
                      onChange={handleInputChange}
                      readOnly={key === "Company_code"}
                      className={`w-full mt-1 px-3 py-2 border rounded-lg shadow-sm focus:ring 
              focus:ring-blue-200 transition ${key === "Company_code"
                          ? "bg-gray-100 cursor-not-allowed"
                          : ""
                        }`}
                    />
                  )}
                </motion.div>
              ))}
          </div>
          {/* GRID END */}

          {/* Buttons */}
          <div className="flex justify-end space-x-4 pt-6">


            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-2 rounded-lg bg-blue-600 text-white font-medium shadow-lg hover:bg-blue-700 transition"
            >
              Save
            </motion.button>


            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => navigate(`/company_list/${firmCode}`)}
              className="px-5 py-2 rounded-lg border border-gray-400 text-gray-700 bg-white hover:bg-gray-100 transition shadow-md"
            >
              Cancel
            </motion.button>


          </div>

        </form>


      </motion.div>
    </div>
  );
}

export default CompanyMaster;
