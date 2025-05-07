import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';

const BillsCard = ({card}) => {
    const navigate = useNavigate()
    useEffect(() => {
            window.scrollTo(0, 0);
        }, []);
    return (

        <div className="flex flex-col w-full p-6 space-y-4 sm:p-10 bg-gray-100 dark:text-gray-800">
	<ul className="flex flex-col divide-y dark:divide-gray-300">
		<li className="flex flex-col py-6 sm:flex-row sm:justify-between">
			<div className="flex w-full space-x-2 sm:space-x-4">
				<img className={card.icon} alt="Polaroid camera" />
				<div className='flex gap-12 justify-end'>
                    <h2>taka</h2>
                    <h2>date</h2>
                    <h3>water</h3>
                    <div className='justify-end'>
                        <button onClick={()=>navigate(`/cardDetails/${card.id}`)} className='btn btn-primary'>text</button>
                    </div>
                </div>
			</div>
		</li>
	</ul>
    
</div>







        // <div>

        // <div className=" rounded-md shadow-md bg-gray-50 text-gray-800">
        //     <img src={card.icon} alt="" />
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