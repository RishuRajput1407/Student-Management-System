import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Update = () => {
  const { id } = useParams(); // 1. Get student ID from URL (/update/:id)
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    name: "",
    age: "",
    email: "",
    course: "",
    grade: "",
  });

  // 2. Fetch student data by ID (pre-fill form)
  useEffect(() => {
    axios
      .get(`http://localhost:5000/student/${id}`)
      .then((response) => {
        setStudent(response.data); // save response in state
      })
      .catch((err) => console.log(err));
  }, [id]);

  // 3. Handle input changes
  function handleChange(e) {
    setStudent({
      ...student, // keep old values
      [e.target.name]: e.target.value, // update only changed field
    });
  }

  // 4. Submit updated data
  function handleSubmit(e) {
    e.preventDefault(); // stop form reload
    axios
      .put(`http://localhost:3000/student/${id}`, student)
      .then(() => {
        alert("Student Updated Successfully!");
        navigate("/"); // go back to home after update
      })
      .catch((err) => console.log(err));
  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          width: "400px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "blue",
          }}
        >
          Update Student
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Name:
            </label>
            <input
              type="text"
              name="name"
              value={student.name}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {/* Age */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Age:
            </label>
            <input
              type="number"
              name="age"
              value={student.age}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={student.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {/* Course */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Course:
            </label>
            <input
              type="text"
              name="course"
              value={student.course}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {/* Grade */}
          <div style={{ marginBottom: "15px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Grade:
            </label>
            <input
              type="text"
              name="grade"
              value={student.grade}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "8px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {/* Submit Button */}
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
            }}
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
};

export default Update;
