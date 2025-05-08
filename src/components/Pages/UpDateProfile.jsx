import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.config';
import Swal from 'sweetalert2';
// 
const UpDateProfile = () => {
  const {setUser,user} = useContext(valueContext)
  // const {user} = use(valueContext);
    const [displayName, setUsername] = useState("");
    const [photoURL, setImageUrl] = useState("");
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
  
    useEffect(() => {
      setUsername(localStorage.getItem("username") || "");
      setImageUrl(localStorage.getItem("imageUrl") || "");
      setEmail(localStorage.getItem("email") || "");
    }, []);
  
    const handleUpdate = () => {
      localStorage.setItem("username", displayName);
      localStorage.setItem("imageUrl", photoURL);
      localStorage.setItem("email", email);

      updateProfile(auth.currentUser,{displayName,photoURL,email})
                  .then(()=>{
                      setUser({...user,displayName,photoURL,email})
                  })
                  const Toast = Swal.mixin({
                                            toast: true,
                                            position: "top-end",
                                            showConfirmButton: false,
                                            timer: 3000,
                                            timerProgressBar: true,
                                            didOpen: (toast) => {
                                              toast.onmouseenter = Swal.stopTimer;
                                              toast.onmouseleave = Swal.resumeTimer;
                                          }
                                          });
                                          Toast.fire({
                                            icon: "success",
                                            title: "update profile successfully"
                                          })

      navigate("/profile");
    };
    return (
        <div className="min-h-screen bg-gray-800 text-white flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Update Your Information</h2>

      <input
        type="text"
        name='name'
        value={displayName}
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
        value={photoURL}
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