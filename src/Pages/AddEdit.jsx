import { useState, useEffect } from "react";
import axios from "axios";
import "./AddEdit.css";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

const initialState = {
  name: "",
  email: "",
  contact: "",
};

const AddEdit = () => {
  const [state, setState] = useState(initialState);
  const { name, email, contact } = state;

  const navigate = useNavigate();
  const { id } = useParams(); // get id from URL

  // If id exists, fetch user data for update
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/user/${id}`)
        .then((res) => setState(res.data))
        .catch((err) => toast.error(err.response?.data || "Error fetching user"));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !contact) {
      toast.error("Please provide value into each input field");
      return;
    }

    try {
      if (id) {
        // Update user
        await axios.put(`http://localhost:5000/user/${id}`, state);
        toast.success("User updated successfully!");
      } else {
        // Add new user
        await axios.post("http://localhost:5000/user", state);
        toast.success("User added successfully!");
      }
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data || "Something went wrong");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  return (
    <div style={{ marginTop: "100px", maxWidth: "500px", marginLeft: "auto", marginRight: "auto" }}>
      <h2>{id ? "Update User" : "Add User"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Enter Name"
          onChange={handleInputChange}
          value={name}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter Email"
          onChange={handleInputChange}
          value={email}
        />
        <label htmlFor="contact">Contact</label>
        <input
          type="number"
          name="contact"
          id="contact"
          placeholder="Enter Contact"
          onChange={handleInputChange}
          value={contact}
        />
        <button type="submit">{id ? "Update" : "Add"}</button>
      </form>
    </div>
  );
};

export default AddEdit;