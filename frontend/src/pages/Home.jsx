import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  function handleLogout(){
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="home-container">
      <h1>Home Page</h1>
      <h4>Welcome! You are on the home page</h4>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
