import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const register = async () => {
    await api.post("/auth/register", user);
    alert("User Registered Successfully");
    setUser({ username: "", password: "" });
  };

  return (
    <div className="card">
      <h2>User Registration</h2>

      <input
        placeholder="Username"
        value={user.username}
        onChange={e => setUser({ ...user, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        value={user.password}
        onChange={e => setUser({ ...user, password: e.target.value })}
      />

      <button onClick={register}>Register</button>
    </div>
  );
}
