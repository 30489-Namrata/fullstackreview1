import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

function AddCertification() {
  const { addCertification, currentUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    issuer: "",
    issueDate: "",
    expiryDate: "",
    visibility: "private",
  });

  const [fileData, setFileData] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFileData({
        type: file.type,
        data: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!currentUser) {
      alert("You must be logged in.");
      return;
    }

    addCertification({
  ...formData,
  ownerId: currentUser.id,
  file: fileData,
});

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex justify-center items-center p-10">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-lg p-10">

        <h1 className="text-2xl font-bold text-gray-800 mb-8">
          Add New Certification
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Certification Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            type="text"
            name="issuer"
            placeholder="Issuing Organization"
            value={formData.issuer}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            type="date"
            name="issueDate"
            value={formData.issueDate}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <input
            type="date"
            name="expiryDate"
            value={formData.expiryDate}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
            required
          />

          <select
            name="visibility"
            value={formData.visibility}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl"
          >
            <option value="private">Private</option>
            <option value="public">Public</option>
          </select>

          <input
            type="file"
            accept="image/*,application/pdf"
            onChange={handleFileChange}
            className="w-full"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-orange-500"
          >
            Save Certification
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddCertification;