// Create RegisterForm.js - Similar extraction

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "./style/Register.css";

const RegisterForm = ({ onClose }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isTeacher, setTeacher] = useState(false);

  const handleRegister = async () => {
    try {
      const response = await axios.post("http://localhost:8082/register", {
        email,
        username,
        phone,
        password,
        isTeacher,
      });

      console.log(response.data);
      toast.success("Registration successful! Please login.");
      onClose();
      navigate("/");
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="register-modal">
      <h1>Sign up</h1>
      <input
        type="text"
        className="data"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        className="data"
        placeholder="Create a username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        type="text"
        className="data"
        placeholder="Phone number"
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        type="password"
        className="pass"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <div className="teacher-checkbox">
        <label>
          <input
            type="checkbox"
            checked={isTeacher}
            onChange={() => setTeacher(!isTeacher)}
          />
          Are you a teacher?
        </label>
      </div>
      <button className="register" onClick={handleRegister}>
        Register
      </button>
      <button onClick={onClose}>Close</button>
    </div>
  );
};

export default RegisterForm;