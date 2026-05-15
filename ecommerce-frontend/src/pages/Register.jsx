import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";

const Register = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { addToast } = useContext(ShopContext);

  const navigate = useNavigate();

  const handleRegister = async (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      addToast("Passwords do not match", "error");
      return;
    }

    try {

      const response = await fetch("http://localhost:8080/auth/register", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username: name,
          email: email,
          password: password
        })

      });

      const data = await response.text();

      if (response.ok) {

        addToast("Registration successful!", "success");

        navigate("/login");

      } else {

        addToast(data, "error");

      }

    } catch (error) {

      console.error(error);

      addToast("Backend connection failed", "error");

    }

  };

  return (

    <div className="login-container">

      <div className="login-box">

        <div className="login-header">
          <h2>Create Account</h2>
          <p>Join ShopMart today</p>
        </div>

        <form className="login-form" onSubmit={handleRegister}>

          <div className="input-group">
            <FaUser className="input-icon" />

            <input
              type="text"
              placeholder="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaEnvelope className="input-icon" />

            <input
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-group">
            <FaLock className="input-icon" />

            <input
              type="password"
              placeholder="Confirm Password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn">
            Sign Up
          </button>

        </form>

        <div className="login-footer">
          <p>
            Already have an account?
            <Link to="/login" className="register-link">
              Log in
            </Link>
          </p>
        </div>

      </div>

    </div>

  );

};

export default Register;