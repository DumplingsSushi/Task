import { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const EditUser = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const ID = decoded.id;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/edit/${ID}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setFormData((prev) => ({
          ...prev,
          name: res.data.name,
          email: res.data.email
        }));

        console.log("User Data Fetched:", res.data);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };

    fetchUser();
  }, [ID, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try{
        await axios.put(`http://localhost:5000/edit/${ID}`, formData, {headers: {Authorization: `Bearer ${token}`}});
        alert("User details updated successfully");
    }
    catch(err){
        console.error("Error updating user", err);
    }
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-96">
        <form onSubmit={handleSubmit} className="space-y-5">
          <h1 className="text-xl text-center font-semibold">
            Edit User Details
          </h1>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-2 border rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full px-4 py-2 border rounded-lg"
            required
          />
          <p className="text-sm text-red-400">Either set-up a new passoword or type in the old one </p>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="New Password"
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full px-4 py-2 border rounded-lg"
          />

          <div className="flex gap-2">
            <button
                onClick={onClose}
                className="cursor-pointer w-1/2 py-2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition"
            >
                Cancel
            </button>
              <button
                type="submit"
                className="cursor-pointer w-1/2 py-2 bg-purple-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition"
              >
                Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUser;
