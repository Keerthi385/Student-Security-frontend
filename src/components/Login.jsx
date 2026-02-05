import { useState } from "react";
import api from "../services/api";

export default function Login({ onLogin }) {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const login = async () => {
    const res = await api.post("/auth/login", user);
    localStorage.setItem("token", res.data);
    onLogin();
  };

  return (
    <div className="card">
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={e => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setUser({ ...user, password: e.target.value })}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}
