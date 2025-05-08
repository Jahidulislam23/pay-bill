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

        //         <div className="hero bg-base-200">
        // <div className="hero-content justify-between lg:flex-row">
        //     <img
        //     src={card.icon}
        //     className="max-w-sm rounded-lg shadow-2xl"
        //     />
        //     <div>
        //     <div className='flex gap-5'>
        //     <h1 className="text-3xl font-bold">{card.bill_type}</h1>
        //     <h1 className="py-6">
        //     {card.amount}
        //     </h1>
        //     <h2>{card.due_date}</h2>
        //     </div>
        //     <div className=''>
        //     <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className=" btn btn-primary font-semibold justify-end">See Details</button>
        //     </div>
        //     </div>
        // </div>
        // </div>

        // <div className="hero   ">
        // <div className="hero-content justify-around gap-12 flex-col lg:flex-row bg-base-200">
        // <img className="w-96 h-50 rounded-lg shadow-2xl" 
        //     src={card.icon}

        // />
        // <div className='flex gap-10'>
        // <h1 className="text-3xl font-semibold tracking-wide ">{card.organization}</h1>
        // <h1>{card.bill_type}</h1>
        // <h1 className='font-bold'>{card.amount}</h1>
        // <h2>{card.due_date}</h2>
        // <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className=" btn btn-primary font-semibold justify-end">See Details</button>
        // </div>
        // </div>
        // </div>



        // <div>

        // <div className=" flex justify-around sm:flex-row-cols rounded-md shadow-md bg-gray-50 text-gray-800">
        //     <img className='w-96 h-50' src={card.icon} alt="" />
        //     {/* <div className='flex pt-22 gap-10'>
        //     <h1 className="text-3xl font-semibold tracking-wide ">{card.organization}</h1>
        //     <h1>{card.bill_type}</h1>
        //     <h1>{card.amount}</h1>
        //     <h2>{card.due_date}</h2>
        //     </div>
        //     <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className="  font-semibold">See Details</button> */}
        //     <div className="flex flex-col justify-between p-6 space-y-8">
        //         <div className="space-y-2">
        //             <h1 className="text-3xl font-semibold tracking-wide">{card.organization}</h1>
        //             <h1>{card.bill_type}</h1>
        //         <h1>{card.amount}</h1>
        //         <h2>{card.due_date}</h2>
        //         </div>
        //         <button onClick={()=>navigate(`/cardDetails/${card.id}`)} type="button" className="flex items-center justify-center w-full p-3 font-semibold bg-green-400 text-black py-2 rounded">See Details</button>
        //     </div>
        //     </div>
        // </div>
    );
};

export default BillsCard;