import React, { useEffect, useState, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Upload({ token }) {
  const [file, setFile] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchResume = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/resumes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setResume(data);
    } catch (err) {
      console.error(err);
      setResume(null);
    }
  }, [token]);

  useEffect(() => {
    fetchResume();
  }, [fetchResume]);

  const handleUpload = async () => {
    if (!file) return toast.error("Please select a file first!");
    setLoading(true);
    const fd = new FormData();
    fd.append("resume", file);
    try {
      const res = await fetch("http://localhost:5000/api/resumes", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "File uploaded successfully!");
        fetchResume();
        setFile(null);
      } else {
        toast.error(data.message || "Upload failed");
      }
    } catch (e) {
      console.error(e);
      toast.error("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete resume?")) return;
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/resumes", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "Deleted successfully!");
        setResume(null);
      } else {
        toast.error(data.message || "Delete failed");
      }
    } catch (e) {
      console.error(e);
      toast.error("Delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <ToastContainer position="top-center" autoClose={2000} />
      <h2>Upload Resume</h2>

      {resume ? (
        <>
          <p><strong>Uploaded:</strong> {resume.originalname || resume.filename}</p>
          <a
  href={`http://localhost:5000/uploads/${resume.filename}`}
  target="_blank"  // 👈 opens file in a new tab
  rel="noopener noreferrer"
  style={{
    display: "inline-block",
    padding: "6px 12px",
    backgroundColor: "#007bff",
    color: "white",
    borderRadius: "4px",
    textDecoration: "none",
    marginBottom: "10px",
  }}
>
  View Resume
</a>


          <div style={{ display: "flex", gap: 8 }}>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Processing..." : "Replace"}
            </button>
            <button onClick={handleDelete} disabled={loading}>Delete</button>
          </div>
        </>
      ) : (
        <>
          <p>No resume uploaded yet.</p>
          <div style={{ display: "flex", gap: 8 }}>
            <input type="file" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handleUpload} disabled={loading}>
              {loading ? "Uploading..." : "Upload"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Upload;
