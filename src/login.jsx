// src/Login.jsx
import { useState, useEffect } from "react";
import { useAuth } from "./contexts/authContext/index.jsx";
import { doSignInWithEmailAndPassword } from "./auth.js";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const getCustomErrorMessage = (message) => {
  if (!message) return "";

  if (message.includes("auth/invalid-credential") || message.includes("auth/invalid-email")) {
    return "Email or password was incorrect";
  }

  if (message.includes("auth/missing-password")) {
    return "Please enter password";
  }

  return "Something went wrong please try agian";
};

const Login = () => {
  const { userLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isSigningIn) {
      setIsSigningIn(true);
      setErrorMessage("");

      try {
        await doSignInWithEmailAndPassword(email, password);
        navigate("/");
      } catch (err) {
        setErrorMessage(getCustomErrorMessage(err.message));
        setIsSigningIn(false);
      }
    }
  };

  useEffect(() => {
    if (userLoggedIn) {
      navigate("/");
    }
  }, [userLoggedIn, navigate]);

  return (
    <div>
      <div className="header">
        <div className="groupname">
        Smart Cargo Station
        </div>
      </div>
      <div className="background">

        <div className="login-container">

          <h2 className="login-title">Login</h2>
          
          <form onSubmit={onSubmit} className="login-form">
            <div className="login-section">
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}

                  placeholder="Email"
                />
                <i className="bx bx-envelope-open"></i>
              </div>

              <div className="form-group">
                <input
                  type="password"
                  id="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}

                  placeholder="Password"
                />
                <i className="bx bx-lock"></i>
              </div>
            </div>
            <div className="login-section" style={{ gap: "10px" }}>
              <button type="submit" className="login-button" disabled={isSigningIn}>
                {isSigningIn ? "Waiting..." : "Login"}
              </button>
              {errorMessage && <p className="error">{errorMessage}</p>}
            </div>
          </form>
        </div>
      </div>
    </div>

  );
};

export default Login;
