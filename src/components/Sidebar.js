import React from "react";
import { Link } from "react-router-dom";
import { FaClipboardList, FaCertificate, FaBriefcase } from "react-icons/fa";

function Sidebar() {
  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "white",
    textDecoration: "none",
    fontSize: "16px"
  };

  return (
    <div
      style={{
        width: "220px",
        height: "100vh",
        background: "#111",
        color: "white",
        padding: "20px"
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Dashboard</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>

        <li style={{ margin: "15px 0" }}>
          <Link to="/assessments" style={linkStyle}>
            <FaClipboardList />
            Assessments
          </Link>
        </li>

        <li style={{ margin: "15px 0" }}>
          <Link to="/certificates" style={linkStyle}>
            <FaCertificate />
            Certificates
          </Link>
        </li>

        <li style={{ margin: "15px 0" }}>
          <Link to="/jobs" style={linkStyle}>
            <FaBriefcase />
            Jobs
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;