import React from 'react';

const HomeAndAbout = () => {
    return (
        <div className="hero bg-base-200  rounded">
        <div className="hero-content flex-col lg:flex-row-reverse">
            <img
            src="https://i.ibb.co.com/Mx5Wmdsz/banking-saving-money-management-account-concept.jpg"
            className="max-w-sm rounded-lg shadow-2xl"
            />
            <div>
            <div className='text-center'>
            <h1 className="text-5xl font-bold text-red-500 ">About</h1>
            <h4 className='text-gray-400'>We operate our banking services in many <br />
            countries around the world.</h4>
            </div>
            <p className="py-6">
            Bank Management is the process of managing a bank’s operations, financial services, resources, and risk to ensure profitability, compliance, and customer satisfaction. It involves overseeing various banking activities like deposits, loans, investments, customer service, regulatory compliance, and risk assessment.
            </p>
            <button className="btn bg-red-400 text-white rounded-3xl w-full">Learn More</button>
            </div>
        </div>
        </div>
    );
};

export default HomeAndAbout;