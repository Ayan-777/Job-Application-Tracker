import { useState } from "react";
import api from "../api";
import { useNavigate,Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handelSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !email.trim() || !password) {
      setError("All fields are required.");
      return;
    }

    if (fullName.length < 2) {
      setError("Name must be at least 2 characters long.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      await api.post("/auth/register", { name: fullName, email, password });
      navigate("/login");
    } catch (error) {
      const data = error.response?.data;

      if (data?.errors) {
        setError(data.errors.join("\n"));
      } else {
        setError(data?.message || "Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h1>CREATE AN ACCOUNT</h1>

      <form onSubmit={handelSubmit}>
        <div className="fullName-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            disabled={isLoading}
          />
        </div>

        <div className="email-field">
          <label htmlFor="email">Email Adress</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Example@gmail.com"
            disabled={isLoading}
          />
        </div>

        <div className="password-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            disabled={isLoading}
          />
        </div>

        <button type="submit" disabled={isLoading}>Create an account</button>
        <h4>I already have an account! <Link to="/login">Login</Link></h4>
      </form>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
