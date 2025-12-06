import { useState, useEffect } from "react";
// import { PencilSquareIcon, Trash2, CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { PencilSquareIcon, CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { Trash2 } from "lucide-react"; 
import TableUtility from "../../common/TableUtility/TableUtility";
import Modal from "../../common/Modal/Modal";
import CreateNewButton from "../../common/Buttons/AddButton";
import {
  useCreateGroupMutation,
  useGetGroupsQuery,
  useUpdateGroupMutation,
  useDeleteGroupMutation,
  useGetGroupsMaxIdQuery,
} from "../../services/groupcodeAPI";

function GroupCode() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const { data: groups = [], refetch } = useGetGroupsQuery();
  const { data: maxGroupId } = useGetGroupsMaxIdQuery();
  const [createGroup] = useCreateGroupMutation();
  const [updateGroup] = useUpdateGroupMutation();
  const [deleteGroup] = useDeleteGroupMutation();

  const [formData, setFormData] = useState({
    Group_name: "",
    Company_code: "",   
    year_code: "",
    created_by: "",   
    modified_by: "",    
  });

  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "success",
  });


  useEffect(() => {
    if (isModalOpen && !editId) {
      const selectedCompany = JSON.parse(sessionStorage.getItem("selected_company") || "{}");
      const createdBy = sessionStorage.getItem("created_by") || "admin";

      setFormData((prev) => ({
        ...prev,
        Company_code: selectedCompany?.Company_code || "",
        created_by: createdBy,
        modified_by: createdBy,
      }));
    }
  }, [isModalOpen, editId]);


  useEffect(() => {
    if (!editId && maxGroupId && isModalOpen) {
      setFormData((prev) => ({ ...prev, Group_code: maxGroupId + 1 }));
    }
  }, [maxGroupId, editId, isModalOpen]);

  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification((prev) => ({ ...prev, show: false })), 3000);
  };

  const resetForm = () => {
    setFormData({
      Group_name: "",
      Company_code: "",
      year_code: "",
      created_by: "",
      modified_by: "",
    });
    setEditId(null);
  };

  const handleAddNew = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleEdit = (row) => {
    setFormData({ ...row });
    setEditId(row.Group_code);
    setIsModalOpen(true);
  };

  const handleDelete = async (groupId) => {
    if (window.confirm("Are you sure you want to delete this group?")) {
      try {
        await deleteGroup(groupId).unwrap();
        showNotification("Group deleted successfully!");
        refetch();
      } catch (error) {
        console.error(error);
        showNotification("Failed to delete group", "error");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateGroup({ groupId: editId, ...formData }).unwrap();
        showNotification("Group updated successfully!");
      } else {
        await createGroup(formData).unwrap();
        showNotification("Group created successfully!");
      }
      resetForm();
      setIsModalOpen(false);
      refetch();
    } catch (error) {
      console.error(error);
      showNotification("Failed to save group", "error");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const columns = [
    { header: "Group Code", accessor: "Group_code" },
    { header: "Group Name", accessor: "Group_name" },
    { header: "Company Code", accessor: "Company_code" },
    { header: "Year", accessor: "year_code" },
    {
      header: "Action",
      accessor: "action",
      isAction: true,
      className: "text-right",
      actionRenderer: (row) => (
        <div className="flex justify-center space-x-3">
          <button
            onClick={() => handleEdit(row)}
            className="p-2 text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
          >
            <PencilSquareIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => handleDelete(row.Group_code)}
            className="p-2 text-red-600 bg-red-50 rounded-md hover:bg-red-100"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen p-4 font-inter">
      {notification.show && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center p-4 rounded-md shadow-lg ${
            notification.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {notification.type === "success" ? (
            <CheckCircleIcon className="h-6 w-6 text-green-500 mr-2" />
          ) : (
            <XCircleIcon className="h-6 w-6 text-red-500 mr-2" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      <TableUtility
        headerContent={<CreateNewButton onClick={handleAddNew} />}
        title="Group Master"
        columns={columns}
        data={groups}
        pageSize={10}
      />

      {/* Modal Form */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editId ? "Edit Group" : "Add New Group"}
        width="800px"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
        

            
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Group Name</label>
              <input
                type="text"
                name="Group_name"
                value={formData.Group_name}
                onChange={handleInputChange}
                required
                className="w-full mt-1 px-3 py-2 border border-black rounded-lg shadow-sm
               focus:outline-none focus:ring-2 focus:ring-black-400 focus:border-blue-500
               transition"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Code</label>
              <input
                type="number"
                name="Company_code"
                value={formData.Company_code}
                readOnly
                 className="w-full mt-1 px-3 py-2 border border-black rounded-lg shadow-sm
               focus:outline-none focus:ring-2 focus:ring-black-400 focus:border-blue-500
               transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Year</label>
              <select
                name="year_code"
                value={formData.year_code}
                onChange={handleInputChange}
                required
                className="w-full mt-1 px-3 py-2 border border-black rounded-lg shadow-sm
               focus:outline-none focus:ring-2 focus:ring-black-400 focus:border-blue-500
               transition"
              >
                <option value="">Select Year</option>
                {Array.from({ length: 11 }, (_, i) => 2020 + i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
</div>

          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
              className="px-4 py-2 border rounded-md"
            >
              Cancel
            </button>

            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">
              {editId ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default GroupCode;
