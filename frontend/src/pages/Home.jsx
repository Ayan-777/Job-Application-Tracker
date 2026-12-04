import api from "../api.js";
import editbtn from "../assets/edit-button.svg";
import deletebtn from "../assets/delete-button.svg";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [applications, setApplications] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    link: "",
    notes: "",
    location: "",
    salary: "",
  });

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get("/applications");
        setApplications(res.data.applications);
      } catch (err) {
        console.error("Failed to fetch applications:", err);
      }
    };

    fetchApplications();
  }, []);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [navigate, token]);

  useEffect(() => {
    async function fetchResume() {
      try {
        const res = await api.get("/auth/me");
        setResumeUrl(res.data.resumeLink || "");
      } catch (err) {
        console.error(err);
      }
    }
    fetchResume();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setFormData({
      company: "",
      role: "",
      status: "Applied",
      link: "",
      notes: "",
      location: "",
      salary: "",
    });
  }

  async function handleAddSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (editingId) {
        const res = await api.put(`/applications/${editingId}`, formData);

        setApplications((prev) =>
          prev.map((item) =>
            item._id === editingId ? res.data.application : item,
          ),
        );

        setEditingId(null);
      } else {
        const result = await api.post("/applications", formData);
        setApplications([result.data.application, ...applications]);
      }
      resetForm();
      setShowForm(false);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this application?")) {
      return;
    }
    try {
      await api.delete(`/applications/${id}`);
      setApplications(applications.filter((app) => app._id !== id));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  }

  function handleEditClick(app) {
    setFormData({
      company: app.company,
      role: app.role,
      status: app.status,
      link: app.link,
      notes: app.notes,
      location: app.location,
      salary: app.salary,
    });
    setEditingId(app._id);
    setShowForm(true);
  }

  function handleOpenResume() {
    if (resumeUrl) {
      window.open(resumeUrl, "_blank");
    }
  }

  async function handleSaveResume() {
    try {
      await api.put("/auth/resume", { resumeUrl });
      setShowResume(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <div className="home-container">
      <h1>Home Page</h1>
      <h4>Welcome! You are on the home page</h4>
      <button onClick={handleLogout}>Logout</button>
      <button
        onClick={() => {
          setShowResume(true);
        }}
      >
        Resume ➔
      </button>
      <button
        onClick={() => {
          resetForm();
          setShowForm(true);
          setEditingId(null);
        }}
      >
        Add application +
      </button>

      {error && <p className="error-message">{error}</p>}

      {/*Form Render */}
      {showForm && (
        <form onSubmit={handleAddSubmit}>
          <button
            onClick={() => {
              resetForm();
              setShowForm(false);
              setEditingId(null);
            }}
            type="button"
          >
            Cancel
          </button>
          <div>
            <label htmlFor="company">Company</label>
            <input
              id="company"
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Write Your Company Name"
              required
            />
          </div>
          <div>
            <label htmlFor="role">Role </label>
            <input
              id="role"
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Write Your Role"
              required
            />
          </div>
          <div>
            <label htmlFor="status">Status</label>
            <select
              name="status"
              id="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
          <div>
            <label htmlFor="link">Job Link</label>
            <input
              id="link"
              type="url"
              name="link"
              value={formData.link}
              onChange={handleChange}
              placeholder="https://..."
              required
            />
          </div>
          <div>
            <label htmlFor="notes">Notes</label>
            <textarea
              id="notes"
              type="text"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              placeholder="Referral details, tech stack, interview dates..."
              required
            />
          </div>
          <div>
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Bengaluru / Remote"
              required
            />
          </div>
          <div>
            <label htmlFor="salary">Salary</label>
            <input
              id="salary"
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="e.g., ₹18 LPA"
            />
          </div>
          <button type="submit">Save Application</button>
        </form>
      )}

      {/* Resume Render */}
      {showResume && (
        <div>
          <input
            id="resumeUrl"
            type="text"
            name="resumeUrl"
            value={resumeUrl}
            onChange={(e) => setResumeUrl(e.target.value)}
          />

          <button className="open-btn" onClick={handleOpenResume}>Open ➔</button>
          <div>
            <button className="close-btn" onClick={() => setShowResume(false)}>
              Close
            </button>
            <button className="save-btn" onClick={handleSaveResume}>Save</button>
          </div>
        </div>
      )}

      <table className="applications-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Applied Date</th>
            <th>Location</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Link</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id}>
              <td>{app.company}</td>
              <td>{app.role}</td>
              <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
              <td>{app.location}</td>
              <td>{app.salary}</td>
              <td>{app.status}</td>
              <td>
                <a href={app.link} target="_blank" rel="noreferrer">
                  Open Link
                </a>
              </td>
              <td>
                <button
                  onClick={() => handleEditClick(app)}
                  type="button"
                  title="Edit"
                >
                  <img src={editbtn} alt="Edit" width="18" />
                </button>
              </td>
              <td>
                <button
                  onClick={() => handleDelete(app._id)}
                  type="button"
                  title="Delete"
                >
                  <img src={deletebtn} alt="Delete" width="18" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
