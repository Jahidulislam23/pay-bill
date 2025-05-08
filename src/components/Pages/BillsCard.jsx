import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';

const BillsCard = ({card}) => {
    console.log(card)
    const navigate = useNavigate()
    useEffect(() => {
            window.scrollTo(0, 0);
        }, []);
    return (


        <div className='px-14 md:flex-col'>
            <div className='lg:flex lg:gap-5 justify-around bg-gray-200 rounded '>
                <img className='w-96 h-50' src={card.icon} alt="" />
            <div className='pt-20 lg:flex lg:gap-7 gap-2 text-center py-5'>
            <h1  className=" font-bold">{card.organization}</h1>
                <h1>{card.bill_type}</h1>
            <h1 className='font-bold'>
            {card.amount}
            </h1>
            <h2>{card.due_date}</h2>
            <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className=" btn btn-primary font-semibold justify-end">See Details</button>
            </div>
            </div>
        </div>

        
    );
};

export default BillsCard;