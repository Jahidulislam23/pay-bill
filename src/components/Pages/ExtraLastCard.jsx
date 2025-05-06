import React from 'react';
import { FaAnglesRight } from "react-icons/fa6";
import { NavLink } from 'react-router';

const ExtraLastCard = () => {
    return (
        <div className="hero bg-linear-65 from-gray-200 to-green-200 rounded">
        <div className="hero-content text-center">
            <div className="">
            <h1 className="text-xl text-green-500">Let's Start!</h1>
            <h1 className="py-3 text-5xl font-bold">
            Discover <span className='text-red-500'>Financial</span> Freedom: <br />
            Open <span className='text-green-500'>Your Account</span> Today
            </h1>
            <p>Read trusted, award-winning journalism. <br />
            Just $2 for 6 months.</p>
            <button className="btn bg-linear-to-t from-sky-500 to-indigo-500 rounded-2xl">Subscriber Now<FaAnglesRight /></button>
            <h1>Already a subscriber?</h1>
            <NavLink to='/signup' rel="noopener noreferrer" href="#" className="hover:underline text-red-600">Register</NavLink>
            </div>
        </div>
        </div>
    );
};

export default ExtraLastCard;