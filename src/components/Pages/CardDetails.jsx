import React, {  use, useEffect} from 'react';
import { useLoaderData, useParams } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
import { toast } from 'react-toastify';
// import { toast } from 'react-toastify';


const CardDetails = () => {
    const {balance, setBalance} = use(valueContext)
    const {id} = useParams();
    const data = useLoaderData()
    const singleData = data.find(data=>data.id==id)
    const {bill_type,icon,organization,amount,due_date} = singleData
    console.log(singleData)
    const handlePayment = () => {

        
            setBalance(balance-amount) 
            toast.success("success you payment")

    }
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);
    
    return (
        
        <div>
            <div className=" flex  px-20 justify-center w-full  rounded-md shadow-md">
            <img src={icon} alt="" className="w-[300px] " />
            <div className="  justify-between p-6 space-y-8">
                <div className="space-y-2">
                    <h2 className="text-6xl font-semibold tracking-wide">{organization}</h2>
                    <h2 className="text-gray-800">{bill_type}</h2>
                    <h2 className="text-gray-800">{amount}</h2>
                    <h2 className="text-gray-800">{due_date}</h2>
                </div>
                <button onClick={handlePayment}  type="button" className="flex items-center justify-center w-full p-3 font-semibold bg-green-400 text-black py-2 rounded">Pay Bill</button>
            </div>
        </div>
        </div>
    );
};

export default CardDetails;