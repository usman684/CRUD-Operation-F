import React from "react";
import "./About.css"; // optional styling file
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about-container" style={{ marginTop: "100px" }}>
      <h2>About This App</h2>
      <p>
        This is a simple CRUD application built with <strong>React</strong> for the frontend
        and <strong>Express.js</strong> for the backend. You can:
      </p>
      <ul>
        <li>Add new users</li>
        <li>View user details</li>
        <li>Update user information</li>
        <li>Delete users</li>
      </ul>
      <p>
        The app uses <strong>React Router v6</strong> for routing, <strong>Axios</strong> for HTTP
        requests, and <strong>React Toastify</strong> for notifications.
      </p>
      <Link to="/">
        <button className="btn btn-back">Go Back Home</button>
      </Link>
    </div>
  );
};

export default About;