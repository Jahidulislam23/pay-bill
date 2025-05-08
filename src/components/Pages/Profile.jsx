import React, { use, useEffect, useState } from 'react';
import { Await, useNavigate } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';

const Profile = () => {
  const {user} = use(valueContext);

  const [username, setUsername] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();
  

  useEffect(() => {
    setUsername(localStorage.getItem("username") || "No Name");
    setImageUrl(localStorage.getItem("imageUrl") || "https://i.ibb.co/default.jpg");
    setEmail(localStorage.getItem("email") || "user@example.com");
  }, []);
  
  
  // const handleClearProfile = () => {
  //   localStorage.removeItem("displayName");
  //   localStorage.removeItem("photoURL");
  //   localStorage.removeItem("email");

  //   setUsername("No Name");
  //   setImageUrl("https://i.ibb.co/default.jpg");
  //   setEmail("user@example.com");
  //   const Toast = Swal.mixin({
  //                             toast: true,
  //                             position: "top-end",
  //                             showConfirmButton: false,
  //                             timer: 3000,
  //                             timerProgressBar: true,
  //                             didOpen: (toast) => {
  //                               toast.onmouseenter = Swal.stopTimer;
  //                               toast.onmouseleave = Swal.resumeTimer;
  //                             }
  //                           });
  //                           Toast.fire({
  //                             icon: "success",
  //                             title: "Profile cleared successfully!"
  //                           });
  // };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
    <img
      src={user.photoURL}
      alt="Profile"
      className="w-40 h-40 rounded-full border-4 border-white mb-4"
    />
    <h2 className="text-xl font-bold mb-2">{user.displayName}</h2>
    <p className="mb-4">{user.email}</p>
    <div>
    <div className='pb-4 pt-4'>
    <button
      onClick={() => navigate("/updateProfile")}
      className="bg-yellow-400 px-4 py-2 rounded hover:bg-yellow-500 text-black"
    >
      Update
    </button>
      </div> 
    {/* <button
          onClick={handleClearProfile}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 text-white"
        >
          Cancel
        </button> */}
    </div>
  </div>
    
  );
};

export default Profile;