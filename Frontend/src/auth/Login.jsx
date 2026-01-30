import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      await api.post("/auth/signup", {
        name,
        email,
        password,
      });
      
      // Auto login after signup
      const res = await api.post("/auth/login", {
        email,
        password,
      });
      
      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Signup failed");
    }
  };


  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>{isSignup ? "Sign Up" : "Login"}</h2>
      
      {error && (
        <div style={{ color: "red", marginBottom: "10px", padding: "10px", backgroundColor: "#ffebee", borderRadius: "4px" }}>
          {error}
        </div>
      )}
      
      <form onSubmit={isSignup ? handleSignup : handleLogin}>
        {isSignup && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />
        )}
        
        <input
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ color: "black", width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ color: "black", width: "100%", padding: "10px", marginBottom: "10px" }}
        />
        
        <button
          type="submit"
          style={{ width: "100%", padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>
      
      <p style={{ marginTop: "20px", textAlign: "center" }}>
        {isSignup ? "Already have an account?" : "Don't have an account?"}
        <button
          onClick={() => {
            setIsSignup(!isSignup);
            setError("");
          }}
          style={{ marginLeft: "5px", background: "none", border: "none", color: "#007bff", cursor: "pointer", textDecoration: "underline" }}
        >
          {isSignup ? "Login" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}
