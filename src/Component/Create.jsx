import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Create = () => {
  const [value, setValue] = useState({
    name: "",
    age: "",
    email: "",
    course: "",
    grade: "",
  });

  const navigate = useNavigate();
  const submitData = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:3000/student", value)
      .then((response) => {
        console.log("response===>", response);
        navigate(`/`);
      })
      .catch((err) => {
        console.error("Error creating student:", err.message);
        // You might want to show this error to the user in the UI
        alert("Failed to create student. Please try again.");
      });
  };
  const handlesubmit = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };
  return (
    <div
      style={{
        width: "400px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <form onSubmit={submitData}>
        <input
          type="text"
          placeholder="Enter name"
          name="name"
          onChange={handlesubmit}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          placeholder="Enter age"
          name="age"
          onChange={handlesubmit}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          placeholder="Enter Email"
          name="Email"
          onChange={handlesubmit}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          placeholder="Enter course"
          name="course"
          onChange={handlesubmit}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          placeholder="Enter grade"
          name="grade"
          onChange={handlesubmit}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "blue",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Add Student
        </button>

        <Link
          to={`/`}
          style={{
            display: "block",
            textAlign: "center",
            textDecoration: "none",
            color: "blue",
            fontWeight: "bold",
            marginTop: "10px",
          }}
        >
          Back
        </Link>
      </form>
    </div>
  );
};

export default Create;
