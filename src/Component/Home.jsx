import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [student, setStudent] = useState([]);

  useEffect(() => {
    getdata();
  }, []);

  function getdata() {
    axios
      .get("http://localhost:3000/student")
      .then((response) => {
        setStudent(response.data);
        console.log("Response===>", response);
      })
      .catch((err) => console.log(err));
  }

  function deletedata(id) {
    const confirmDelete = window.confirm("Would you like to Delete?");
    if (confirmDelete) {
      axios
        .delete("http://localhost:3000/student/" + id)
        .then(() => {
          getdata(); // refresh the list after deletion
        })
        .catch((err) => console.log(err));
    }
  }

  return (
    <div
      style={{
        width: "90%",
        margin: "20px auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          border: "2px solid blue",
          color: "blueviolet",
          padding: "10px",
          borderRadius: "8px",
          backgroundColor: "#f0f8ff",
        }}
      >
        Student Management System
      </h1>

      {/* Create Student Button */}
      <Link to="/create">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Create Student
        </button>
      </Link>

      {/* Table */}
      <table
        style={{
          width: "100%",
          marginTop: "20px",
          borderCollapse: "collapse",
          textAlign: "center",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Sid</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Age</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Email</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Course</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Grade</th>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {student.map((item, index) => (
            <tr key={index}>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.id}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.name}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.age}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.email}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.course}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {item.grade}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                <Link
                  to={`/read/${item.id}`}
                  style={{ marginRight: "10px", color: "blue" }}
                >
                  Read
                </Link>
                |
                <Link
                  to={`/update/${item.id}`}
                  style={{ marginLeft: "10px", marginRight: "10px", color: "orange" }}
                >
                  Update
                </Link>
                |
                <Link
                  to={`/create`}
                  style={{ marginLeft: "10px", marginRight: "10px", color: "green" }}
                >
                  Create
                </Link>
                <button
                  onClick={() => deletedata(item.id)}
                  style={{
                    marginLeft: "10px",
                    padding: "5px 10px",
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
