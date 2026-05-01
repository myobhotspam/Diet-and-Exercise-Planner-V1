import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { setAuthToken } from "./services/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      setAuthToken(token);
      localStorage.setItem("token", token);
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div>
      <nav style={styles.nav}>
        <h2 style={{ margin: 0 }}>Fitness App</h2>

        {token && (
          <button onClick={logout} style={styles.logoutBtn}>
            Logout
          </button>
        )}
      </nav>

      <div style={styles.container}>
        {token ? <Dashboard /> : <Login setToken={setToken} />}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    backgroundColor: "orange",
    padding: "15px",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logoutBtn: {
    background: "white",
    color: "orange",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "4px"
  },
  container: {
    padding: "20px"
  }
};

export default App;