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
            <HomeAndAbout></HomeAndAbout>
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