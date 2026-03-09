import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./View.css"; // optional styling
import { toast } from "react-toastify";

const View = () => {
  const [user, setUser] = useState({});
  const { id } = useParams();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/user/${id}`);
        setUser(response.data);
      } catch (err) {
        toast.error(err.response?.data || "Error fetching user");
      }
    };
    fetchUser();
  }, [id]);

  return (
    <div style={{ marginTop: "100px", maxWidth: "500px", marginLeft: "auto", marginRight: "auto" }}>
      <h2>View User</h2>
      <div className="view-card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Contact:</strong> {user.contact}</p>
      </div>
      <Link to="/">
        <button className="btn btn-back">Back</button>
      </Link>
    </div>
  );
};

export default View;