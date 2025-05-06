import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';

const BillsCard = ({card}) => {
    const navigate = useNavigate()
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);
    return (
        <div>

        <div className=" rounded-md shadow-md bg-gray-50 text-gray-800">
            <img src={card.icon} alt="" />
            <div className="flex flex-col justify-between p-6 space-y-8">
                <div className="space-y-2">
                    <h1 className="text-3xl font-semibold tracking-wide">{card.organization}</h1>
                    <h1>{card.bill_type}</h1>
                <h1>{card.amount}</h1>
                <h2>{card.due_date}</h2>
                </div>
                <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className="flex items-center justify-center w-full p-3 font-semibold bg-green-400 text-black py-2 rounded">See Details</button>
            </div>
            </div>
        </div>
    );
};

export default BillsCard;