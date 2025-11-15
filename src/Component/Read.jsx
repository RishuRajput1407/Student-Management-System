import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const Read = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/student/${id}`)
      .then((response) => {
        setStudent(response.data);
        console.log("response ====>", response);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!student) return <p>Loading...</p>;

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
          textAlign: "center",
          width: "400px",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            border: "2px solid blue",
            display: "inline-block",
            padding: "10px 20px",
            marginBottom: "20px",
            color: "blue",
            borderRadius: "8px",
          }}
        >
          Student Details
        </h1>

        {/* Student Info */}
        <p>
          <b>ID:</b> {student.id}
        </p>
        <p>
          <b>Name:</b> {student.name}
        </p>
        <p>
          <b>Age:</b> {student.age}
        </p>
        <p>
          <b>Email:</b> {student.email}
        </p>
        <p>
          <b>Course:</b> {student.course}
        </p>
        <p>
          <b>Grade:</b> {student.grade}
        </p>

        {/* Back Button */}
        <Link to="/">
          <button
            style={{
              marginTop: "20px",
              padding: "10px 15px",
              border: "none",
              borderRadius: "5px",
              backgroundColor: "blue",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "darkblue")
            }
            onMouseOut={(e) => (e.target.style.backgroundColor = "blue")}
          >
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Read;
