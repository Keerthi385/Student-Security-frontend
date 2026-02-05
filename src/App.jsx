import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Students from "./components/Students";
import "./styles.css";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return (
    <div className="container">
      {!loggedIn ? (
        <>
          <Register />
          <Login onLogin={() => setLoggedIn(true)} />
        </>
      ) : (
        <>
          <button
            onClick={() => {
              localStorage.clear();
              setLoggedIn(false);
            }}
          >
            Logout
          </button>

          <Students />
        </>
      )}
    </div>
  );
}
