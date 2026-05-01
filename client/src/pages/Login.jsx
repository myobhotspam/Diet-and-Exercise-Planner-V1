import { useState } from "react";
import API, { setAuthToken } from "../services/api";

export default function Login({ setToken }) {
  const [isSignup, setIsSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    try {
      if (isSignup) {
        // CREATE ACCOUNT
        await API.post("/auth/signup", { email, password });
        alert("Account created! You can now log in.");
        setIsSignup(false);
      } else {
        // LOGIN
        const res = await API.post("/auth/login", { email, password });
        setAuthToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
      }
    } catch (err) {
      alert(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={styles.container}>
      <h2>{isSignup ? "Create Account" : "Login"}</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleSubmit}>
        {isSignup ? "Sign Up" : "Login"}
      </button>

      <p
        onClick={() => setIsSignup(!isSignup)}
        style={styles.toggle}
      >
        {isSignup
          ? "Already have an account? Login"
          : "Don't have an account? Sign up"}
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "300px",
    margin: "50px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  toggle: {
    color: "blue",
    cursor: "pointer",
    fontSize: "14px"
  }
};