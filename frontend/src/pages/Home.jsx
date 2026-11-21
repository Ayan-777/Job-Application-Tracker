import api from "../api.js";
import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [applications, setApplications] = useState([]);


  useEffect(() => {
    const fetchApplications = async() => {
      try {
        const res = await api.get('/applications');
        setApplications(res.data.applications)
      } catch (err) {
        console.error('Failed to fetch applications:', err)
      }
    };

    fetchApplications()
  },[])

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [navigate, token]);

  function handleLogout(){
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="home-container">
      <h1>Home Page</h1>
      <h4>Welcome! You are on the home page</h4>
      <button onClick={handleLogout}>Logout</button>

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
                  Open
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
