import { useState } from "react";
import api from "../api.js";
import { useNavigate,Link } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handelSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/")
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return(
    <div className="login-container">
        <h1>Login</h1>
        <h3>Welcome Back!</h3>

        <form onSubmit={handelSubmit}>
            <div className="email-field">
                <label htmlFor="email">Email</label>
                <input 
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your Email"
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
                placeholder="Enter your Password"
                disabled={isLoading}
                 />
            </div>

             {error && <p className="error-message">{error}</p>}

             <button type="submit" disabled={isLoading} >
                {isLoading? "Logging in..." : "Login"}
             </button>
             <Link to="/register">Create account</Link>
        </form>
    </div>
  )
}
