import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const UpDateProfile = () => {
    const [username, setUsername] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
  
    useEffect(() => {
      setUsername(localStorage.getItem("username") || "");
      setImageUrl(localStorage.getItem("imageUrl") || "");
      setEmail(localStorage.getItem("email") || "");
    }, []);
  
    const handleUpdate = () => {
      localStorage.setItem("username", username);
      localStorage.setItem("imageUrl", imageUrl);
      localStorage.setItem("email", email);

      navigate("/profile");
    };
    return (
        <div className="min-h-screen bg-gray-800 text-white flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Update Your Information</h2>

      <input
        type="text"
        name='name'
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter Name"
        className="mb-4 p-2 rounded bg-gray-700 w-64"
      />
      <input
        type="email"
        name='email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
        className="mb-4 p-2 rounded bg-gray-700 w-64"
      />

      <input
        type="photoURL"
        name='photoURL'
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        placeholder="Enter Photo URL"
        className="mb-4 p-2 rounded bg-gray-700 w-64"
      />

      <button
        onClick={handleUpdate}
        className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded"
      >
        Update Information
      </button>
      
    </div>
    );
};

export default UpDateProfile;