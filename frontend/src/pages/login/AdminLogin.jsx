import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookie from "js-cookie";
import { ToastContainer, toast } from "react-toastify";
import "./AdminLogin.scss";
import axios from "axios";
import { render } from "../../host";

const AdminLogin = () => {
  const [userData, setUserData] = useState({
    password: "",
    email: "",
  });

  const navigate = useNavigate();

  const onChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const toastOptions = {
    position: "bottom-right",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
    closeOnClick: true,
  };

  const handleValidation = () => {
    const { email, password } = userData;
    if (email === "") {
      toast.error("Email and Password is required.", toastOptions);
      return false;
    } else if (password === "") {
      toast.error("Email and Password is required.", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = userData;

    if (handleValidation()) {
      const host = `${render}/api/auth/admin/login`;

      const response = await axios.post(host, {
        email,
        password,
        admin: true,
      });

      const { data } = response;

      if (data.status) {
        localStorage.setItem("user", JSON.stringify(data.userData));
        Cookie.set("adminJwtToken", data.jwtToken, { expires: 9 });
        setUserData({
          password: "",
          email: "",
        });
        navigate("/admin");
      } else {
        toast.error(data.msg, toastOptions);
      }
    }
  };

  return (
    <div className="admin-login-page">
      <div className="box">
        <div className="border-line"></div>
        <form onSubmit={handleSubmit}>
          <h2>
            MovieMate
            <span className="admin-badge">Admin</span>
          </h2>
          <div className="input-box">
            <input 
              type="email" 
              name="email"
              value={userData.email}
              onChange={onChange}
              required 
            />
            <span>Admin Email</span>
            <i></i>
          </div>
          <div className="input-box">
            <input 
              type="password"
              name="password"
              value={userData.password}
              onChange={onChange}
              required 
            />
            <span>Admin Password</span>
            <i></i>
          </div>
          <div className="imp-links">
            <Link to="/admin/register">Register as Admin</Link>
            <Link to="/login">User Login</Link>
          </div>
          <input type="submit" value="Admin Login" className="btn" />
        </form>
      </div>
      
      <ToastContainer />
    </div>
  );
};

export default AdminLogin;
