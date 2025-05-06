import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import BillsCard from './BillsCard';
import { valueContext } from '../mainLayout/MainLayout';

const Bills = () => {
    
    const data = useLoaderData();
    
    const {user} = useContext(valueContext)
    console.log(user)

    return (
        <div className='grid md:grid-cols-2 lg:grid-cols-3 px-14 gap-5 pt-10'>
            {
                data.map(card=> <BillsCard key={card.id} card={card}></BillsCard>)
            }
        </div>
    );
};

export default Bills;