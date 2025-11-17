import React, { useEffect, useState, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function DepartmentTable({ token }) {
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({ deptName: "", description: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/departments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDepartments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch departments error:", err);
      setDepartments([]);
    }
  }, [token]);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const openAdd = () => {
    setEditingDept(null);
    setFormData({ deptName: "", description: "" });
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (dept) => {
    setEditingDept(dept);
    setFormData({
      deptName: dept.deptName || "",
      description: dept.description || "",
    });
    setErrors({});
    setShowModal(true);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.deptName.trim()) newErrors.deptName = "Department name is required";
    else if (/^\s|\s$/.test(formData.deptName))
      newErrors.deptName = "Space added in front or end of name";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    try {
      const method = editingDept ? "PUT" : "POST";
      const url = editingDept
        ? `http://localhost:5000/api/departments/${editingDept._id}`
        : "http://localhost:5000/api/departments";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const saved = await res.json();

      if (editingDept)
        setDepartments((prev) => prev.map((d) => (d._id === saved._id ? saved : d)));
      else setDepartments((prev) => [...prev, saved]);

      toast.success(
        editingDept ? "Department successfully updated" : "Department successfully added"
      );

      setShowModal(false);
      setEditingDept(null);
      setFormData({ deptName: "", description: "" });
    } catch (err) {
      console.error("Save department error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/departments/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setDepartments((prev) => prev.filter((d) => d._id !== id));
      setConfirmDelete(null);
      toast.success("Department successfully deleted");
    } catch (err) {
      console.error("Delete department error:", err);
    }
  };

  const filteredDepartments = departments.filter((d) =>
    d.deptName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: 10 }}>
      <ToastContainer position="top-center" autoClose={2000} />
      <h2>Departments</h2>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Search by department name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "6px", width: "50%" }}
        />
        <button onClick={openAdd}>Add Department</button>
      </div>

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f4f4f4" }}>
          <tr>
            <th>Department Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredDepartments.length > 0 ? (
            filteredDepartments.map((dept) => (
              <tr key={dept._id}>
                <td>{dept.deptName}</td>
                <td>{dept.description}</td>
                <td>
                  <button onClick={() => openEdit(dept)}>Edit</button>
                  <button onClick={() => setConfirmDelete(dept._id)} style={{ marginLeft: 8 }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No departments found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ background: "#fff", padding: 20, width: 420, borderRadius: 8 }}>
            <h3>{editingDept ? "Edit Department" : "Add Department"}</h3>

            {["deptName", "description"].map((field) => (
              <div key={field} style={{ marginBottom: 8 }}>
                <input
                  placeholder={
                    field === "deptName" ? "Department Name" : "Description"
                  }
                  value={formData[field]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  style={{ width: "100%" }}
                />
                {errors[field] && (
                  <div style={{ color: "red", fontSize: 12 }}>{errors[field]}</div>
                )}
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button onClick={() => setShowModal(false)}>Cancel</button>
              <button onClick={handleSave}>Save</button>
            </div>
          </div>
        </div>
      )}

      {confirmDelete && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
            <p>Do you want to delete this department?</p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button onClick={() => setConfirmDelete(null)}>Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)}>OK</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DepartmentTable;
