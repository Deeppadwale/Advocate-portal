
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Select from "react-select";
import DynamicTable from "../../common/TableUtility/TableUtility";
import Modal from "../../common/Modal/Modal";
import CreateNewButton from "../../common/Buttons/AddButton";
import { PencilSquareIcon, CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { Trash2 } from "lucide-react";
import { PhoneIcon, MessageSquare, PhoneOutgoing } from "lucide-react";
import { PlusCircle } from "lucide-react";
import { useGetGroupsQuery } from "../../services/groupcodeAPI";
import {
  useCreateContactMutation,
  useGetContactsQuery,
  useUpdateContactMutation,
  useGetContactsMaxidQuery,
  useDeleteContactMutation,
} from "../../services/contactApi";
/* ---------- Styles & helpers ---------- */
const BLUE = {
  border: "border-blue-500",
};
const makeSelectStyle = {
  control: (provided, state) => ({
    ...provided,
    minHeight: "40px",
    borderRadius: "0.5rem",
    border: state.isFocused ? "1.5px solid #3b82f6" : "1px solid #cbd5e1",
    boxShadow: state.isFocused ? "0 0 0 4px rgba(59,130,246,0.08)" : "none",
    "&:hover": { borderColor: "#3b82f6" },
    zIndex: 20, // ✅ helps inside modal
  }),

  menu: (provided) => ({
    ...provided,
    zIndex: 99999, // ✅ dropdown appears above everything
  }),

  menuPortal: (provided) => ({
    ...provided,
    zIndex: 99999, // ✅ required when using menuPortalTarget
  }),

  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "#dbeafe",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "#1e3a8a",
    fontWeight: 600,
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "#1e3a8a",
    ":hover": { backgroundColor: "#bfdbfe", color: "#1e40af" },
  }),
  placeholder: (provided) => ({
    ...provided,
    color: "#6b7280",
  }),
};

const INPUT =
  "w-full mt-1 px-3 py-2 rounded-xl shadow-sm bg-white placeholder-gray-400 text-gray-900 " +
  "border border-gray-300 transition-all focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200";
const autosizeTextarea = (el) => {
  if (!el) return;
  el.style.height = "auto";
  el.style.height = `${Math.min(el.scrollHeight, 400)}px`;
};
/* ---------- Component ---------- */
export default function Contact() {
  // UI state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("contact"); // "contact" | "reference" | "special"
  const [notification, setNotification] = useState({ show: false, message: "", type: "success" });
  const [showDeleteConfirmModal, setShowDeleteConfirmModal] = useState(false);
  const [deleteIdToConfirm, setDeleteIdToConfirm] = useState(null);
  const [specialDates, setSpecialDates] = useState([
    { date: "", remark: "" }
  ]);
  // form state (aligned with backend)
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    contact_id: "",
    name: "",
    number: "",           // backend expects 'number'
    city: "",
    address: "",
    category: "",         // CSV of categories
    designation: "",
    remark: "",
    other_details: "",
    email: "",
    reference: "",        // CSV of referenced IDs
    reference_name: "",   // CSV of referenced names
    reference_remark: "",
    special_date: "",     // single date string (YYYY-MM-DD) — backend Column(Date)
    date_remark: "",      // single string
  });
  // refs for autosize
  const addressRef = useRef(null);
  const otherRef = useRef(null);
  const remarkRef = useRef(null);
  // multi-select states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedReferences, setSelectedReferences] = useState([]);
  // API hooks
  const { data: tableData = [], isLoading: isTableLoading, isError, refetch } = useGetContactsQuery();
  const { data: maxContactId = 0, isLoading: isMaxIdLoading, refetch: refetchMaxId } = useGetContactsMaxidQuery();
  const [addContact] = useCreateContactMutation();
  const [updateContact] = useUpdateContactMutation();
  const [deleteContact] = useDeleteContactMutation();
  const { data: groups = [], isLoading: isGroupsLoading } = useGetGroupsQuery();
  // derived options
  const referenceOptions = tableData?.map((c) => ({ value: c.contact_id, label: c.name })) || [];
  const groupOptions = (groups || []).map((g) => ({ value: g.Group_name, label: g.Group_name }));
  const [expandedRowId, setExpandedRowId] = useState(null);
  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification((p) => ({ ...p, show: false })), 3000);
  };
  // auto-number for new
  useEffect(() => {
    if (!editId && isModalOpen && !isMaxIdLoading) {
      const next = Number(maxContactId || 0) + 1;
      setFormData((p) => ({ ...p, contact_id: next }));
    }
  }, [editId, isModalOpen, maxContactId, isMaxIdLoading]);
  // reset form (backend aligned)

  const handleRowClick = (contact) => {
    setCurrentContact({
      id: contact.id,
      first_name: contact.first_name,
      last_name: contact.last_name,
      address: contact.address,
      phone: contact.phone,
      phone_secondary: contact.phone_secondary,
      phone_third: contact.phone_third,
      email: contact.email,
      category_name: contact.category_name,
      date_of_birth: contact.date_of_birth,
      user_role: contact.user_role,
      relationship: contact.relationship,
      emailType: contact.emailType,
      emergency: contact.emergency,
      special_dates: contact.special_dates ?? [],  // Add your dynamic dates
    });

    setIsEditing(true);
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      contact_id: "",
      name: "",
      number: "",
      city: "",
      address: "",
      category: "",
      designation: "",
      remark: "",
      other_details: "",
      email: "",
      reference: "",
      reference_name: "",
      reference_remark: "",
      special_date: "",
      date_remark: "",
    });
    setSelectedCategories([]);
    setSelectedReferences([]);
    setEditId(null);
    setActiveSection("contact");
  };
  // open add modal
  const handleAddNew = async () => {
    resetForm();
    await refetchMaxId();
    setIsModalOpen(true);
  };
  // edit existing row -> map backend fields into form
  const handleEdit = (row) => {
    const {
      contact_id,
      name,
      number,
      city,
      address,
      category,
      designation,
      remark,
      other_details,
      email,
      reference,
      reference_name,
      reference_remark,
      special_date,
      date_remark,
    } = row;
    setFormData({
      contact_id: contact_id ?? "",
      name: name ?? "",
      number: number ?? "",
      city: city ?? "",
      address: address ?? "",
      category: category ?? "",
      designation: designation ?? "",
      remark: remark ?? "",
      other_details: other_details ?? "",
      email: email ?? "",
      reference: reference ?? "",
      reference_name: reference_name ?? "",
      reference_remark: reference_remark ?? "",
      special_date: special_date ? (typeof special_date === "string" ? special_date : special_date?.substr?.(0, 10) || "") : "",
      date_remark: date_remark ?? "",
    });
    // populate selects
    if (category) {
      const cats = (category || "").split(",").map((s) => s.trim()).filter(Boolean);
      setSelectedCategories(cats.map((c) => groupOptions.find((g) => g.value === c) || { value: c, label: c }));
    } else {
      setSelectedCategories([]);
    }

    if (reference_name) {
      const refs = (reference_name || "").split(",").map((s) => s.trim()).filter(Boolean);
      setSelectedReferences(refs.map((r) => referenceOptions.find((o) => o.label === r) || { value: r, label: r }));
    } else {
      setSelectedReferences([]);
    }
    setEditId(contact_id);
    setIsModalOpen(true);
    setActiveSection("contact");
  };
  // delete
  const handleDelete = (id) => {
    setDeleteIdToConfirm(id);
    setShowDeleteConfirmModal(true);
  };
  const confirmDelete = async () => {
    try {
      await deleteContact(deleteIdToConfirm).unwrap();
      showNotification("Contact deleted successfully!");
      refetch();
    } catch (err) {
      showNotification("Failed to delete!", "error");
    } finally {
      setShowDeleteConfirmModal(false);
      setDeleteIdToConfirm(null);
    }
  };
  // generic input handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };
  // categories multi-select (max 5)
  const handleCategoryMultiSelect = (options) => {
    const selected = options || [];
    if (selected.length > 5) {
      showNotification("Maximum 5 categories allowed", "error");
      return;
    }
    setSelectedCategories(selected);
    setFormData((p) => ({ ...p, category: selected.map((s) => s.value).join(", ") }));
  };
  // references multi-select (max 3)
  const handleReferenceSelect = (options) => {
    const selected = options || [];
    if (selected.length > 3) {
      showNotification("Maximum 3 references allowed", "error");
      return;
    }
    setSelectedReferences(selected);
    setFormData((p) => ({
      ...p,
      reference_name: selected.map((s) => s.label).join(", "),
      reference: selected.map((s) => s.value).join(","),
    }));
  };
  // validation helpers
  const validatePhone = (num) => {
    if (!num) return false;
    const digits = num.replace(/\D/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };
  const validateEmail = (mail) => {
    if (!mail) return true;
    return /^\S+@\S+\.\S+$/.test(mail);
  };

  const handleRemoveSpecialDate = (index) => {
    const updated = specialDates.filter((_, i) => i !== index);
    setSpecialDates(updated);
  };
  const handleSpecialDateChange = (index, field, value) => {
    const updated = [...specialDates];
    updated[index][field] = value;
    setSpecialDates(updated);
  };
  const handleAddSpecialDate = () => {
    if (specialDates.length >= 5) return;
    setSpecialDates([...specialDates, { date: "", remark: "" }]);
  };
  // submit to backend (payload matches SQLAlchemy model)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.name.trim()) return showNotification("Name is required", "error");
    if (!formData.number || !validatePhone(formData.number)) return showNotification("Valid phone number is required", "error");
    if (!formData.city || !formData.city.trim()) return showNotification("City is required", "error");
    if (!validateEmail(formData.email)) return showNotification("Invalid email", "error");
    try {
      const payload = {
        contact_id: formData.contact_id || undefined,
        name: formData.name,
        city: formData.city,
        number: formData.number,
        address: formData.address || "",
        category: formData.category || "",
        designation: formData.designation || "",
        remark: formData.remark || "",
        other_details: formData.other_details || "",
        email: formData.email || "",
        reference: formData.reference || "",
        reference_name: formData.reference_name || "",
        reference_remark: formData.reference_remark || "",

        special_date: specialDates.map(d => d.date).join(","),   // CSV
        date_remark: specialDates.map(d => d.remark).join(","),
      };
      if (editId) {
        await updateContact({ contactId: editId, ...payload }).unwrap();
        showNotification("Contact updated successfully!");
      } else {
        await addContact(payload).unwrap();
        showNotification("Contact added successfully!");
      }
      resetForm();
      setIsModalOpen(false);
      refetch();
    } catch (err) {
      console.error(err);
      // If backend returns validation detail, show succinctly
      if (err?.data?.detail) {
        showNotification(Array.isArray(err.data.detail) ? err.data.detail[0]?.msg || "Save failed" : err.data.detail, "error");
      } else {
        showNotification("Save failed!", "error");
      }
    }
  };
  useEffect(() => {
    if (formData.special_date) {
      const datesArr = formData.special_date.split(",");
      const remarksArr = (formData.date_remark || "").split(",");

      const combined = datesArr.map((d, i) => ({
        date: d,
        remark: remarksArr[i] || ""
      }));

      setSpecialDates(combined);
    }
  }, [formData]);
  // table columns
  const columns = [
    { header: "Contact ID", accessor: "contact_id" },
    { header: "Name", accessor: "name" },
    { header: "Number", accessor: "number" },
    { header: "City", accessor: "city" },
    { header: "Email", accessor: "email" },
    {
      header: "Action",
      accessor: "action",
      isAction: true,
      actionRenderer: (row) => (
        <div className="flex items-center space-x-2">
          {/* <button
              onClick={() => handleEdit(row)}
              ...
            >
              <PencilSquareIcon ... />
            </button>
            <button
              onClick={() => handleDelete(row.contact_id)}
              ...
            >
              <Trash2 ... />
            </button> */}

          <button
            onClick={(e) => { e.stopPropagation(); handleEdit(row); }}
            className="p-2 rounded-full bg-white border border-gray-200 shadow hover:shadow-md transition"
            title="Edit"
          >
            <PencilSquareIcon className="h-5 w-5 text-blue-600" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); handleDelete(row.contact_id); }}
            className="p-2 rounded-full bg-white border border-gray-200 shadow hover:shadow-md transition"
            title="Delete"
          >
            <Trash2 className="h-5 w-5 text-red-600" />
          </button>

        </div>
      ),
    },
  ];

  // loaders & error
  if (isTableLoading || isGroupsLoading) return <div className="p-8 text-center">Loading...</div>;
  if (isError) return <div className="p-8 text-center text-red-600">Error loading data</div>;



      const handleRowToggle = (row) => {
        setExpandedRowId((prev) => (prev === row.contact_id ? null : row.contact_id));
      };


    // {expandableRow && expandedRowId === row.contact_id && (
    //   <tr className="bg-gray-100">
    //     <td colSpan={columns.length} className="p-4">
    //       {expandableRow(row)}
    //     </td>
    //   </tr>
    // )}

  return (
    <div className="bg-gray-50 min-h-screen font-inter p-6">
      {/* Notification */}

      {/* Table */}
      <div className="mb-6">
        {/* Table */}
        {/* <div className="mb-6">
        <TableUtility
          headerContent={<CreateNewButton onClick={handleAddNew} />}
          title="Contact Information"
          columns={columns}
          data={tableData}
          pageSize={10}
        />
      </div> */}

<DynamicTable
  title="Contacts"
  headerContent={<CreateNewButton onClick={handleAddNew} />}
  columns={columns}
  data={tableData}
  expandableRow={(row) => (
    <div>
      <p><strong>Email:</strong> {row.email}</p>
      <p><strong>Address:</strong> {row.address}</p>
      <p><strong>Reference:</strong> {row.reference_name}</p>
      <p><strong>Remark:</strong> {row.date_remark}</p>
    </div>
  )}
  onRowToggle={handleRowToggle}
  expandedRowId={expandedRowId}
/>

      </div>

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); resetForm(); }} title={editId ? "Edit Contact" : "Add New Contact"} width="1500px">
        <AnimatePresence>
          {notification.show && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`fixed top-6 right-6 px-5 py-3 rounded-xl shadow-lg z-50 border ${notification.type === "success" ? "bg-green-50 border-green-200 text-green-800" : "bg-red-50 border-red-200 text-red-800"
                }`}
            >
              {notification.type === "success" ? (
                <CheckCircleIcon className="h-5 w-5 inline-block mr-2 text-green-600" />
              ) : (
                <XCircleIcon className="h-5 w-5 inline-block mr-2 text-red-600" />
              )}
              {notification.message}
            </motion.div>
          )}
        </AnimatePresence>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Details */}
          <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setActiveSection((p) => (p === "contact" ? null : "contact"))}
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-white to-gray-50"
            >
              <div className="text-lg font-semibold text-gray-800">Contact Details</div>
              <div className="text-xl text-gray-600">{activeSection === "contact" ? "▲" : "▼"}</div>
            </button>

            <AnimatePresence initial={false}>
              {activeSection === "contact" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Contact ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Contact ID</label>
                      <input readOnly value={formData.contact_id} className={`${INPUT} ${BLUE.border}`} />
                    </div>
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Name <span className="text-red-500">*</span></label>
                      <input name="name" value={formData.name} onChange={handleInputChange} className={`${INPUT} ${BLUE.border}`} />
                    </div>
                    {/* Number */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700"> Main Number <span className="text-red-500">*</span></label>
                      <div className="flex">
                        <input name="number" value={formData.number} onChange={handleInputChange} className={`${INPUT} ${BLUE.border} rounded-r-xl`} />
                        <div className="ml-2 inline-flex items-center space-x-2">
                          <a
                            href={`https://wa.me/${formData.number?.replace(/\D/g, "")}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 32 32"
                              className="h-11 w-11 rounded-full hover:bg-green-200"
                            >
                              <path fill="#25D366" d="M16,3C9.37,3,4,8.37,4,15c0,2.64,0.86,5.08,2.33,7.07L5,29l7.2-1.88C13.04,27.69,14.49,28,16,28
                              c6.63,0,12-5.37,12-12S22.63,3,16,3z"/>
                              <path fill="#FFF" d="M23.13,19.2c-0.33-0.16-1.94-0.96-2.24-1.07c-0.3-0.11-0.52-0.16-0.74,0.16c-0.22,0.33-0.85,1.07-1.04,1.29c-0.19,0.22-0.37,0.24-0.7,0.08c-0.33-0.16-1.4-0.52-2.67-1.66c-0.99-0.88-1.66-1.96-1.85-2.29c-0.19-0.33-0.02-0.51,0.14-0.67c0.14-0.14,0.33-0.37,0.49-0.55c0.16-0.19,0.21-0.33,0.33-0.55c0.11-0.22,0.05-0.41-0.03-0.57c-0.08-0.16-0.74-1.78-1.02-2.44c-0.27-0.66-0.55-0.57-0.74-0.57c-0.19,0-0.41-0.03-0.63-0.03s-0.58,0.08-0.88,0.41c-0.3,0.33-1.15,1.12-1.15,2.73c0,1.61,1.18,3.17,1.34,3.39c0.16,0.22,2.33,3.71,5.66,5.06c0.79,0.33,1.41,0.52,1.89,0.66c0.79,0.25,1.5,0.21,2.06,0.13c0.63-0.09,1.94-0.79,2.21-1.56c0.27-0.77,0.27-1.43,0.19-1.56C23.65,19.39,23.46,19.36,23.13,19.2z" />
                            </svg>
                          </a>
                          <a href={`tel:${formData.number}`} className="p-2 bg-white border border-blue-900 rounded-full shadow-sm hover:bg-blue-100">
                            <PhoneIcon className="h-5 w-5 text-blue-900" />
                          </a>
                          <a href={`sms:${formData.number}`} className="p-2 bg-white border border-blue-900 rounded-full shadow-sm hover:bg-blue-100">
                            <MessageSquare className="h-5 w-5 text-blue-900" />
                          </a>
                        </div>
                      </div>
                    </div>
                    {/* City */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">City / Village <span className="text-red-500">*</span></label>
                      <input name="city" value={formData.city} onChange={handleInputChange} className={`${INPUT} ${BLUE.border}`} />
                    </div>

                    {/* Designation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Designation</label>
                      <input name="designation" value={formData.designation} onChange={handleInputChange} className={`${INPUT} ${BLUE.border}`} />
                    </div>

                    {/* Category */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700">Category (max 5)</label>
                      <Select
                        isMulti
                        options={groupOptions}
                        value={selectedCategories}
                        onChange={handleCategoryMultiSelect}
                        placeholder="Select categories..."
                        styles={makeSelectStyle}
                        className="mt-1"
                      />
                    </div>

                    {/* Address */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <textarea
                        ref={addressRef}
                        name="address"
                        value={formData.address}
                        onChange={(e) => {
                          handleInputChange(e);
                          autosizeTextarea(addressRef.current);
                        }}
                        className={`${INPUT} resize-none`}
                        onFocus={() => autosizeTextarea(addressRef.current)}
                      />
                    </div>

                    {/* Other Details */}
                    <div className="md:col-span-1">
                      <label className="block text-sm font-medium text-gray-700">Other Details</label>
                      <textarea
                        ref={otherRef}
                        name="other_details"
                        value={formData.other_details}
                        onChange={(e) => {
                          handleInputChange(e);
                          autosizeTextarea(otherRef.current);
                        }}
                        className={`${INPUT} resize-none`}
                        onFocus={() => autosizeTextarea(otherRef.current)}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <input name="email" value={formData.email} onChange={handleInputChange} className={`${INPUT} ${BLUE.border}`} />
                    </div>

                    {/* Remark */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Remark</label>
                      <textarea
                        ref={remarkRef}
                        name="remark"
                        value={formData.remark}
                        onChange={(e) => {
                          handleInputChange(e);
                          autosizeTextarea(remarkRef.current);
                        }}
                        className={`${INPUT} resize-none`}
                        onFocus={() => autosizeTextarea(remarkRef.current)}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Reference */}
          <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() => setActiveSection((p) => (p === "reference" ? null : "reference"))}
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-white to-gray-50"
            >
              <div className="text-lg font-semibold text-gray-800">Reference</div>
              <div className="text-xl text-gray-600">{activeSection === "reference" ? "▲" : "▼"}</div>
            </button>

            <AnimatePresence initial={false}>
              {activeSection === "reference" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Reference (link existing contacts) — max 3</label>
                      <Select
                        isMulti
                        options={referenceOptions}
                        value={selectedReferences}
                        onChange={handleReferenceSelect}
                        placeholder="Pick references..."
                        styles={makeSelectStyle}
                        className="mt-1"
                        menuPortalTarget={document.body}   // <—— REQUIRED
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Reference Name (manual)</label>
                      <input name="reference_name" value={formData.reference_name} onChange={handleInputChange} className={`${INPUT} ${BLUE.border}`} />
                    </div>

                    <div className="md:cols-2 colspan-2">
                      <label className="block text-sm font-medium  text-gray-700">Reference Remark</label>
                      <textarea name="reference_remark" value={formData.reference_remark} onChange={(e) => { handleInputChange(e); autosizeTextarea(e.target); }} className={`${INPUT} resize-none`} />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Special Date */}
          {/* Special Dates Section */}
          <div className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm">
            <button
              type="button"
              onClick={() =>
                setActiveSection((p) => (p === "special" ? null : "special"))
              }
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-white to-gray-50 hover:from-gray-50 hover:to-gray-50"
            >
              <div className="text-lg font-semibold text-gray-800">Special Dates</div>
              <div className="text-xl text-gray-600">
                {activeSection === "special" ? "▲" : "▼"}
              </div>
            </button>

            <AnimatePresence initial={false}>
              {activeSection === "special" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="p-6"
                >
                  <div className="space-y-3">

                    {/* Add Button Row */}
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-600">
                        Add up to 5 special dates
                      </div>

                      <button
                        type="button"
                        onClick={handleAddSpecialDate}
                        disabled={specialDates.length >= 5}
                        className={`flex items-center gap-2 ml-auto ${specialDates.length >= 5
                          ? "text-gray-400 cursor-not-allowed"
                          : "text-green-600 hover:underline"
                          }`}
                      >
                        <PlusCircle size={25} strokeWidth={2} />
                      </button>
                    </div>

                    {/* Limit Message */}
                    {specialDates.length >= 5 && (
                      <div className="text-red-500 text-sm">
                        You can add only 5 special dates.
                      </div>
                    )}

                    {/* Empty State */}
                    {specialDates.length === 0 && (
                      <div className="text-sm text-gray-400">No special dates added.</div>
                    )}

                    {/* Dates List */}
                    {specialDates.map((item, index) => (
                      <div
                        key={index}
                        className="grid grid-cols-1 md:grid-cols-3 gap-2 items-center"
                      >
                        {/* Date Input */}
                        <input
                          type="date"
                          value={item.date}
                          onChange={(e) =>
                            handleSpecialDateChange(index, "date", e.target.value)
                          }
                          className="w-full mt-1 px-3 py-2 border border-blue-500 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        />

                        {/* Remark Input */}
                        <input
                          type="text"
                          placeholder="Remark"
                          value={item.remark}
                          onChange={(e) =>
                            handleSpecialDateChange(index, "remark", e.target.value)
                          }
                          className="w-full mt-1 px-3 py-2 border border-blue-500 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                        />

                        {/* Remove Button */}
                        <div className="flex items-center justify-start md:justify-end">
                          <button
                            type="button"
                            onClick={() => handleRemoveSpecialDate(index)}
                            className="px-3 py-1 rounded-md bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 transition"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* Buttons */}
          <div className="flex items-center justify-end gap-3">
            <button type="button" onClick={() => { setIsModalOpen(false); resetForm(); }} className="px-5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition border border-gray-200">Cancel</button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"> {editId ? "Update" : "Save"} </button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <Modal isOpen={showDeleteConfirmModal} onClose={() => setShowDeleteConfirmModal(false)} title="Confirm Delete">
        <div className="p-4 text-center">
          <p className="mb-4">Are you sure you want to delete this contact?</p>
          <div className="flex justify-center gap-3">
            <button onClick={() => setShowDeleteConfirmModal(false)} className="px-4 py-2 rounded-xl border border-gray-200">Cancel</button>
            <button onClick={confirmDelete} className="px-4 py-2 rounded-xl bg-red-600 text-white">Delete</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}