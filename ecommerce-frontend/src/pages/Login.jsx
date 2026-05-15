import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import "./Login.css";

const Login = () => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useContext(ShopContext);

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:8080/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.text();

      // ================= ADMIN / USER LOGIN =================

      if (data === "ADMIN" || data === "USER") {

        login(username);

        localStorage.setItem("username", username);

        localStorage.setItem("role", data);

        alert("Login Successful");

        // ================= ADMIN LOGIN =================
        if (data === "ADMIN") {
          navigate("/admin/dashboard");
        } else {
          navigate("/");
        }

      } else {

        alert(data);
      }

    } catch (error) {

      console.log(error);

      alert("Server Error");
    }
  };

  return (

    <div className="login-page-wrapper">

      <div className="login-container">

        {/* Left Panel */}

        <div className="login-features">

          <span className="platform-tag">
            SHOPMART EXCLUSIVE
          </span>

          <h1 className="features-title">
            Secure login for shoppers
          </h1>

          <p className="features-desc">
            Access your account, track your orders,
            and manage your wishlist with ease.
          </p>

          <div className="feature-cards">

            <div className="feature-card">
              <span className="feature-tag">
                NEW FEATURE
              </span>

              <h3>
                Seamless shopping experience
              </h3>
            </div>

            <div className="feature-card">
              <span className="feature-tag">
                SECURE
              </span>

              <h3>
                Enhanced account security
              </h3>
            </div>

          </div>

        </div>

        {/* Login Form */}

        <div className="login-form-panel">

          <div className="logo-container">
            <FiLock />
          </div>

          <h1>Welcome Back</h1>

          <p className="subtitle">
            Login to your ShopMart account
          </p>

          <form
            onSubmit={handleLogin}
            className="login-form"
          >

            <div className="form-group">

              <label htmlFor="username">
                Username
              </label>

              <div className="input-wrapper">

                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) =>
                    setUsername(e.target.value)
                  }
                  placeholder="Enter your username"
                  required
                />

              </div>

            </div>

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >

                  {showPassword
                    ? <FiEyeOff />
                    : <FiEye />}

                </button>

              </div>

            </div>

            <div className="form-options">

              <label className="remember-me">

                <input type="checkbox" />

                <span>Remember me</span>

              </label>

              <a href="#"
                className="forgot-password">

                Forgot password?

              </a>

            </div>

            <button
              type="submit"
              className="login-btn"
            >

              🚀 Login

            </button>

          </form>

          <div className="divider"></div>

          <div className="social-logins">

            <button className="social-btn">
              <FcGoogle />
              Continue with Google
            </button>

            <button className="social-btn">
              <FaGithub />
              Continue with GitHub
            </button>

          </div>

          <div className="login-footer">

            <p>
              Don't have an account?

              <Link
                to="/register"
                className="register-link"
              >

                Create Account

              </Link>

            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="login-right">

          <div className="test-credentials">

            <span
              style={{
                color: '#6366f1',
                fontWeight: 'bold'
              }}
            >

              Admin Login:

            </span>

            Username:
            <span className="credential-badge">
              anshu
            </span>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Login;