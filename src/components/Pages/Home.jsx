import React, { useEffect } from 'react';
import { NavLink } from 'react-router';
import laptop from '../../assets/woman-desk-with-laptop-credit-card.jpg'
import Card from './Card';
import HomeAndAbout from './HomeAndAbout';
import CardSection from './CardSection';
import ExtraLastCard from './ExtraLastCard';

const Home = () => {
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);
    return (
        <div className='px-10 pt-5'>
            <div className='flex justify-between flex-col lg:flex-row py-5 px-10 border bg-gray-400 rounded-xl '>
            <div>
                <h1 className='text-6xl font-semibold pb-3 text-white'>Pay Bills At Ease</h1>
                <p className='text-4xl pb-3 text-white'>Billing And Payment Effortless Experience For Everyone .</p>
                <NavLink to='/bills'><button className="bg-green-400 text-black rounded w-24 h-10 ">Bills</button></NavLink>
            </div>
            <div>
                <img className='w-[400px]' src={laptop} alt="" />
            </div>
        </div>
            <div className='py-10'>
                {import.meta.env.VITE_name}
            <HomeAndAbout></HomeAndAbout>
            </div>
            <div className='text-center'>
                <h1 className='text-red-400 text-2xl'>Featured Services</h1>
                <h2 className='text-blue-400 font-bold text-5xl mt-3'>Empowering You with Loan Knowledge and <br />
                Comparison Tools</h2>
                <p className='text-gray-400 mt-5 pb-4'>We are dedicated to providing you with valuable services that simplify your loan search and empower you to make <br />
                informed borrowing decisions. Our comprehensive range of services</p>
            </div>
        <div className='px-36'>
            <Card></Card>
        </div>
        <div  className='py-10'>
            <CardSection></CardSection>
        </div>
        <div>
            <ExtraLastCard></ExtraLastCard>
        </div>
        </div>
    );
};

export default Home;