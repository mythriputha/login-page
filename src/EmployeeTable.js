import React, { useEffect, useState, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function EmployeeTable({ token }) {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmp, setEditingEmp] = useState(null);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/employees?page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setEmployees(Array.isArray(data.employees) ? data.employees : []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Fetch employees error:", err);
      setEmployees([]);
    }
  }, [token, page]);

  const fetchDepartments = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/departments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDepartments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch departments error:", err);
    }
  }, [token]);

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, [fetchEmployees, fetchDepartments]);

  const openAdd = () => {
    setEditingEmp(null);
    setFormData({ name: "", phone: "", email: "", department: "" });
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (emp) => {
    setEditingEmp(emp);
    setFormData({
      name: emp.name || "",
      phone: emp.phone || "",
      email: emp.email || "",
      department: emp.department || "",
    });
    setErrors({});
    setShowModal(true);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (/^\s|\s$/.test(formData.name))
      newErrors.name = "Space added in front or end of name";

    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone))
      newErrors.phone = "Phone number must be 10 digits";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email))
      newErrors.email = "Email must be in @gmail.com format";

    if (!formData.department.trim())
      newErrors.department = "Department is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    try {
      const method = editingEmp ? "PUT" : "POST";
      const url = editingEmp
        ? `http://localhost:5000/api/employees/${editingEmp._id}`
        : "http://localhost:5000/api/employees";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      await res.json();

      toast.success(
        editingEmp ? "Employee successfully updated" : "Employee successfully added"
      );

      setShowModal(false);
      setEditingEmp(null);
      setFormData({ name: "", phone: "", email: "", department: "" });
      fetchEmployees();
    } catch (err) {
      console.error("Save employee error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setConfirmDelete(null);
      toast.success("Employee successfully deleted");
      fetchEmployees();
    } catch (err) {
      console.error("Delete employee error:", err);
    }
  };

  const filteredEmployees = employees.filter(
  (e) => e.name && e.name.toLowerCase().includes(searchTerm.toLowerCase())
);


  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:5000/api/employees/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "File uploaded successfully!");
        fetchEmployees(); // refresh employees
      } else {
        toast.error(data.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    }
  };

  return (
    <div style={{ padding: 10 }}>
      <ToastContainer position="top-center" autoClose={2000} />
      <h2>Employees</h2>

      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Search by employee name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "6px", width: "50%" }}
        />
        <button onClick={openAdd}>Add Employee</button>
      </div>

      <input
        type="file"
        accept=".xlsx, .xls"
        onChange={handleFileUpload}
        style={{ marginBottom: "15px" }}
      />

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#f4f4f4" }}>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <tr key={emp._id}>
                <td>{emp.name}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <button onClick={() => openEdit(emp)}>Edit</button>
                  <button
                    onClick={() => setConfirmDelete(emp._id)}
                    style={{ marginLeft: 8 }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>
        <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>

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
            <h3>{editingEmp ? "Edit Employee" : "Add Employee"}</h3>

            {["name", "phone", "email"].map((field) => (
              <div key={field} style={{ marginBottom: 8 }}>
                <input
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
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

            <div style={{ marginBottom: 8 }}>
              <select
                value={formData.department}
                onChange={(e) =>
                  setFormData({ ...formData, department: e.target.value })
                }
                style={{ width: "100%", padding: 5 }}
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d._id} value={d.deptName}>
                    {d.deptName}
                  </option>
                ))}
              </select>
              {errors.department && (
                <div style={{ color: "red", fontSize: 12 }}>{errors.department}</div>
              )}
            </div>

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
            <p>Do you want to delete this employee?</p>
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

export default EmployeeTable;
