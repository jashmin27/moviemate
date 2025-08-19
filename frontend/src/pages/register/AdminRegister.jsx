import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import Cookie from "js-cookie";
import "./AdminRegister.scss";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { render } from "../../host";

const AdminRegister = () => {
  const [userData, setUserData] = useState({
    name: "",
    password: "",
    email: "",
    confirmPassword: "",
  });

  const onChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };
  const navigate = useNavigate();

  const toastOptions = {
    position: "bottom-right",
    autoClose: 3000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
    closeOnClick: true,
  };

  const handleValidation = () => {
    const { password, confirmPassword, name, email } = userData;
    if (password !== confirmPassword) {
      toast.error(
        "Password and confirm password should be same.",
        toastOptions
      );
      return false;
    } else if (name.length < 3) {
      toast.error(
        "Username should be greater than 3 characters.",
        toastOptions
      );
      return false;
    } else if (password.length < 4) {
      toast.error(
        "Password should be equal or greater than 8 characters.",
        toastOptions
      );
      return false;
    } else if (email === "") {
      toast.error("Email is required.", toastOptions);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, name } = userData;

    if (handleValidation()) {
      const host = `${render}/api/auth/admin/register`;

      const response = await axios.post(host, {
        name,
        password,
        email,
      });
      const { data } = response;

      if (data.status) {
        localStorage.setItem("user", JSON.stringify(data.userData));
        Cookie.set("adminJwtToken", data.jwtToken, { expires: 2 });
        setUserData({
          name: "",
          password: "",
          email: "",
          confirmPassword: "",
        });
        navigate("/admin");
      } else {
        toast.error(data.msg, toastOptions);
      }
    }
  };

  return (
    <div className="admin-register-page">
      <div className="box">
        <div className="border-line"></div>
        <form onSubmit={handleSubmit}>
          <h2>
            MovieMate
            <span className="admin-badge">Admin Register</span>
          </h2>
          <div className="input-box">
            <input 
              type="text" 
              name="name"
              value={userData.name}
              onChange={onChange}
              required 
            />
            <span>Admin Username</span>
            <i></i>
          </div>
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
          <div className="input-box">
            <input 
              type="password"
              name="confirmPassword"
              value={userData.confirmPassword}
              onChange={onChange}
              required 
            />
            <span>Confirm Password</span>
            <i></i>
          </div>
          <div className="imp-links">
            <Link to="/admin/login">Admin Login</Link>
            <Link to="/register">User Register</Link>
          </div>
          <input type="submit" value="Register Admin" className="btn" />
        </form>
      </div>
      
      <ToastContainer />
    </div>
  );
};

export default AdminRegister;
